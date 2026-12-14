"""Build site/data/zips.json and site/data/metros.json from public sources.

Run:  python pipeline/build_data.py
Every source is optional: if one fails to download, the step falls back to the
next best source and records that in site/data/meta.json, so the page can mark
those numbers as estimates.
"""
import io, json, re, sys, zipfile, datetime, statistics, traceback
from pathlib import Path
import requests
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "site" / "data"
STATIC = OUT  # hand-maintained states.json lives beside the generated files
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
      "Accept": "*/*"}
LOG = {"built": datetime.date.today().isoformat(), "sources": {}}


def log(key, ok, note):
    LOG["sources"][key] = {"ok": ok, "note": note}
    print(("OK   " if ok else "FAIL ") + key + ": " + note, flush=True)


def get(url, **kw):
    r = requests.get(url, headers=UA, timeout=180, **kw)
    r.raise_for_status()
    if url.endswith((".xlsx", ".zip")) and not r.content[:2] == b"PK":
        raise ValueError(f"not a zip/xlsx file: {r.headers.get('content-type')} {r.content[:200]!r}")
    return r


def first_ok(key, urls, fn):
    """Try each url with fn(response) until one works."""
    for u in urls:
        try:
            out = fn(get(u))
            log(key, True, u)
            return out
        except Exception as e:  # noqa: BLE001
            print(f"  {key}: {u} failed: {e}", flush=True)
            print("    " + traceback.format_exc().strip().splitlines()[-3][:300], flush=True)
    log(key, False, "all urls failed: " + ", ".join(urls))
    return None


def col(df, *pats):
    """Find a column whose name matches any regex (case-insensitive)."""
    for p in pats:
        for c in df.columns:
            if re.search(p, str(c), re.I):
                return c
    raise KeyError(f"no column like {pats} in {list(df.columns)[:30]}")


def num(x):
    try:
        v = float(str(x).replace(",", "").replace("$", ""))
        return v if v == v else None
    except Exception:  # noqa: BLE001
        return None


# ---------------------------------------------------------------- zip list
def load_geonames(r):
    z = zipfile.ZipFile(io.BytesIO(r.content))
    df = pd.read_csv(z.open("US.txt"), sep="\t", header=None, dtype=str,
                     names=["cc", "zip", "place", "state", "st", "county", "cfips3",
                            "a3", "a3c", "lat", "lon", "acc"])
    df = df[df.st.notna() & df.cfips3.notna()]
    return df


STATE_FIPS = {"AL": "01", "AK": "02", "AZ": "04", "AR": "05", "CA": "06", "CO": "08", "CT": "09", "DE": "10", "DC": "11",
              "FL": "12", "GA": "13", "HI": "15", "ID": "16", "IL": "17", "IN": "18", "IA": "19", "KS": "20", "KY": "21",
              "LA": "22", "ME": "23", "MD": "24", "MA": "25", "MI": "26", "MN": "27", "MS": "28", "MO": "29", "MT": "30",
              "NE": "31", "NV": "32", "NH": "33", "NJ": "34", "NM": "35", "NY": "36", "NC": "37", "ND": "38", "OH": "39",
              "OK": "40", "OR": "41", "PA": "42", "RI": "44", "SC": "45", "SD": "46", "TN": "47", "TX": "48", "UT": "49",
              "VT": "50", "VA": "51", "WA": "53", "WV": "54", "WI": "55", "WY": "56"}


# ---------------------------------------------------------------- HUD rents
def load_safmr(r):
    df = pd.read_excel(io.BytesIO(r.content), dtype=str)
    zc = col(df, r"^zip", r"zip code")
    cols = [col(df, rf"SAFMR\s*{b}\s*BR$", rf"SAFMR\s*{b}BR$", rf"safmr.*{b}\s*br") for b in range(5)]
    out = {}
    for _, row in df.iterrows():
        z = str(row[zc]).strip().zfill(5)
        v = [num(row[c]) for c in cols]
        if all(v):
            out[z] = v
    if len(out) < 10000:
        raise ValueError(f"only {len(out)} SAFMR zips")
    return out


def load_county_fmr(r):
    df = pd.read_excel(io.BytesIO(r.content), dtype=str)
    fc = col(df, r"^fips$", r"fips2010", r"fips")
    cols = [col(df, rf"^fmr_?{b}$", rf"fmr{b}") for b in range(5)]
    out = {}
    for _, row in df.iterrows():
        f = str(row[fc]).strip()
        f5 = f.zfill(10)[:5] if len(f) > 5 else f.zfill(5)
        v = [num(row[c]) for c in cols]
        if all(v) and f5 not in out:
            out[f5] = v
    if len(out) < 2000:
        raise ValueError(f"only {len(out)} counties")
    return out


# ---------------------------------------------------------------- Zillow
def load_zillow(r):
    df = pd.read_csv(io.BytesIO(r.content), dtype={"RegionName": str})
    date_cols = [c for c in df.columns if re.match(r"\d{4}-\d{2}-\d{2}", str(c))]
    out = {}
    for _, row in df.iterrows():
        z = str(row["RegionName"]).zfill(5)
        for c in reversed(date_cols[-6:]):  # latest non-empty of last 6 months
            v = row[c]
            if pd.notna(v):
                out[z] = float(v)
                break
    if len(out) < 1000:
        raise ValueError(f"only {len(out)} zips")
    LOG.setdefault("zillow_month", {})[r.url.rsplit("/", 1)[-1]] = date_cols[-1]
    return out


ZBASE = "https://files.zillowstatic.com/research/public_csvs"


# ---------------------------------------------------------------- Census ACS
SF = "https://www2.census.gov/programs-surveys/acs/summary_file/{y}/table-based-SF/data/5YRData/acsdt5y{y}-{t}.dat"


def acs_table(year, table):
    """ACS 5-year table-based summary file: every geography, no API key needed."""
    r = get(SF.format(y=year, t=table))
    df = pd.read_csv(io.BytesIO(r.content), sep="|", dtype=str, usecols=lambda c: c == "GEO_ID" or c.endswith("_E001"))
    vc = [c for c in df.columns if c.endswith("_E001")][0]
    z, c = {}, {}
    for g, v in zip(df["GEO_ID"], df[vc]):
        g = str(g)
        if g.startswith("860Z200US"):
            z[g[-5:]] = num(v)
        elif g.startswith("0500000US"):
            c[g[-5:]] = num(v)
    return z, c


def load_acs():
    """Returns {zcta: [median value, median RE taxes, median gross rent, population, housing units]}, same for counties."""
    tables = ["b25077", "b25103", "b25064", "b01003", "b25001"]
    for year in (2024, 2023, 2022):
        try:
            parts = [acs_table(year, t) for t in tables]
            z = {k: [p[0].get(k) for p in parts] for k in parts[0][0]}
            c = {k: [p[1].get(k) for p in parts] for k in parts[0][1]}
            log("census_acs", True, f"ACS {year} 5-year summary file, {len(z)} ZCTAs, {len(c)} counties")
            LOG["acs_year"] = year
            return z, c
        except Exception as e:  # noqa: BLE001
            print(f"  acs {year} failed: {e}", flush=True)
    log("census_acs", False, "ACS summary files failed")
    return {}, {}


# ---------------------------------------------------------------- BEA RPP
def load_bea(r, level):
    z = zipfile.ZipFile(io.BytesIO(r.content))
    name = [n for n in z.namelist() if n.lower().endswith(".csv") and "definition" not in n.lower()
            and "footnote" not in n.lower()]
    frames = [pd.read_csv(z.open(n), dtype=str, encoding="latin-1") for n in name]
    df = pd.concat(frames)
    df.columns = [str(c).strip() for c in df.columns]
    years = [c for c in df.columns if re.fullmatch(r"\d{4}", c)]
    yr = years[-1]
    LOG.setdefault("bea_year", {})[level] = yr
    print("  BEA columns:", list(df.columns)[:12], "descriptions:", list({str(x) for x in df["Description"]})[:20], flush=True)
    out = {}
    for _, row in df.iterrows():
        g = str(row.get("GeoFIPS", "")).strip().strip('"').strip()
        d = str(row.get("Description", "")).lower()
        v = num(row.get(yr))
        if not v:
            continue
        k = ("all" if "all items" in d else "goods" if d.strip().startswith("rpps: goods") or d.strip() == "goods" or "goods" in d and "services" not in d
             else "housing" if "housing" in d or "rents" in d else "util" if "utilities" in d
             else "svc" if "other" in d else None)
        if k:
            out.setdefault(g, {})[k] = v
    if len(out) < 40:
        raise ValueError(f"only {len(out)} geos")
    return out


def load_cbsa(r):
    df = pd.read_excel(io.BytesIO(r.content), header=2, dtype=str)
    cc = col(df, r"^CBSA Code")
    tc = col(df, r"^CBSA Title")
    kc = col(df, r"Metropolitan/Micropolitan")
    sf = col(df, r"FIPS State Code")
    cf = col(df, r"FIPS County Code")
    out, titles = {}, {}
    for _, row in df.iterrows():
        if pd.isna(row[cc]) or pd.isna(row[sf]):
            continue
        f = str(row[sf]).zfill(2) + str(row[cf]).zfill(3)
        metro = "Metropolitan" in str(row[kc])
        out[f] = (str(row[cc]), metro)
        titles[str(row[cc])] = str(row[tc])
    if len(out) < 1000:
        raise ValueError("too few counties")
    return out, titles


# ---------------------------------------------------------------- childcare (DOL NDCP)
def load_ndcp(r):
    df = pd.read_excel(io.BytesIO(r.content), dtype=str)
    fc = col(df, r"COUNTY_FIPS_CODE", r"county_fips")
    yc = col(df, r"STUDYYEAR", r"year")
    ic = col(df, r"^MCINFANT$", r"mc_?infant")
    df["_y"] = df[yc].astype(float)
    latest = df["_y"].max()
    df = df[df["_y"] == latest]
    out = {}
    for _, row in df.iterrows():
        v = num(row[ic])
        if v:
            out[str(row[fc]).split(".")[0].zfill(5)] = v * 52
    if len(out) < 500:
        raise ValueError("too few counties")
    LOG["childcare_year"] = int(latest)
    return out


# ---------------------------------------------------------------- Redfin price per sq ft
def load_redfin(r):
    """Latest 90-day median sale price and price per sq ft by zip, all residential."""
    out, latest = {}, ""
    rdr = pd.read_csv(io.BytesIO(r.content), sep="\t", compression="gzip", dtype=str, chunksize=200000,
                      usecols=lambda c: c.upper() in {"PERIOD_END", "PERIOD_DURATION", "REGION", "PROPERTY_TYPE",
                                                      "MEDIAN_SALE_PRICE", "MEDIAN_PPSF"})
    for ch in rdr:
        ch.columns = [c.upper() for c in ch.columns]
        ch = ch[(ch.PROPERTY_TYPE == "All Residential") & (ch.PERIOD_DURATION == "90")]
        for pe, rg, ps, pr in zip(ch.PERIOD_END, ch.REGION, ch.MEDIAN_PPSF, ch.MEDIAN_SALE_PRICE):
            z = re.sub(r"\D", "", str(rg))[-5:]
            if len(z) != 5 or not num(ps):
                continue
            if z not in out or pe > out[z][0]:
                out[z] = (pe, num(ps), num(pr))
            latest = max(latest, pe)
    if len(out) < 5000:
        raise ValueError(f"only {len(out)} zips")
    LOG["redfin_period"] = latest
    # drop stale zips (no sales in the last year)
    cut = str(int(latest[:4]) - 1) + latest[4:]
    return {z: v[1:] for z, v in out.items() if v[0] >= cut}


def load_gazetteer(r):
    z = zipfile.ZipFile(io.BytesIO(r.content))
    n = [x for x in z.namelist() if x.endswith(".txt")][0]
    df = pd.read_csv(z.open(n), sep="\t", dtype=str)
    df.columns = [c.strip() for c in df.columns]
    return {str(g).strip()[-5:]: num(a) for g, a in zip(df[col(df, "^GEOID")], df[col(df, "ALAND_SQMI")])}


# ---------------------------------------------------------------- Realtor.com listings by zip
def load_realtor(r):
    """Latest month: median listing price per sq ft and median listed home size, by zip."""
    df = pd.read_csv(io.BytesIO(r.content), dtype=str)
    zc, pc, sc = col(df, "^postal_code"), col(df, "price_per_square_f"), col(df, "^median_square_feet$")
    mc = col(df, "month_date")
    latest = df[mc].dropna().max()
    df = df[df[mc] == latest]
    out = {}
    for z, p, sq in zip(df[zc], df[pc], df[sc]):
        z = str(z).split(".")[0].zfill(5)
        if num(p):
            out[z] = (num(p), num(sq))
    if len(out) < 3000:
        raise ValueError(f"only {len(out)} zips")
    LOG["realtor_month"] = latest
    return out


def med(vals):
    vals = [v for v in vals if v]
    return statistics.median(vals) if vals else None


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    gn = first_ok("geonames_zip", ["https://download.geonames.org/export/zip/US.zip"], load_geonames)
    if gn is None:
        sys.exit("zip list is required")
    yr = datetime.date.today().year
    fy = [yr + 1, yr, yr - 1]  # HUD fiscal years start in October
    safmr = first_ok("hud_safmr", [f"https://www.huduser.gov/portal/datasets/fmr/fmr{y}/fy{y}_safmrs.xlsx" for y in fy]
                     + [f"https://www.huduser.gov/portal/datasets/fmr/fmr{y}/fy{y}_safmrs_revised.xlsx" for y in fy],
                     load_safmr) or {}
    cfmr = first_ok("hud_county_fmr", [f"https://www.huduser.gov/portal/datasets/fmr/fmr{y}/FY{str(y)[2:]}_FMRs.xlsx" for y in fy]
                    + [f"https://www.huduser.gov/portal/datasets/fmr/fmr{y}/FY{str(y)[2:]}_FMRs_revised.xlsx" for y in fy],
                    load_county_fmr) or {}
    zori = first_ok("zillow_zori", [f"{ZBASE}/zori/Zip_zori_uc_sfrcondomfr_sm_month.csv",
                                    f"{ZBASE}/zori/Zip_zori_uc_sfrcondomfr_sm_sa_month.csv"], load_zillow) or {}
    zhvi = first_ok("zillow_zhvi", [f"{ZBASE}/zhvi/Zip_zhvi_uc_sfrcondo_tier_0.33_0.67_sm_sa_month.csv"], load_zillow) or {}
    zbr = {}
    for b in range(1, 6):
        zbr[b] = first_ok(f"zillow_zhvi_{b}br", [f"{ZBASE}/zhvi/Zip_zhvi_bdrmcnt_{b}_uc_sfrcondo_tier_0.33_0.67_sm_sa_month.csv"],
                          load_zillow) or {}
    acs_z, acs_c = load_acs()
    cbsa_res = first_ok("census_cbsa", [
        "https://www2.census.gov/programs-surveys/metro-micro/geographies/reference-files/2023/delineation-files/list1_2023.xlsx",
        "https://www2.census.gov/programs-surveys/metro-micro/geographies/reference-files/2020/delineation-files/list1_2020.xlsx"],
        load_cbsa)
    cbsa, titles = cbsa_res if cbsa_res else ({}, {})
    rpp_m = first_ok("bea_rpp_metro", ["https://apps.bea.gov/regional/zip/MARPP.zip"], lambda r: load_bea(r, "metro")) or {}
    rpp_s = first_ok("bea_rpp_state", ["https://apps.bea.gov/regional/zip/SARPP.zip"], lambda r: load_bea(r, "state")) or {}
    ndcp = {}  # dol.gov blocks automated downloads; childcare uses the national average x local service prices


    realtor = first_ok("realtor_listings", ["https://econdata.s3-us-west-2.amazonaws.com/Reports/Core/RDC_Inventory_Core_Metrics_Zip.csv"],
                       load_realtor) or {}
    static = json.loads((STATIC / "states.json").read_text())
    nat_cc = static["childcare_national_infant_center"]
    rows, by_cbsa = [], {}
    st_ptax = {}
    for st, sf in STATE_FIPS.items():
        cs = [v for k, v in acs_c.items() if k.startswith(sf) and v[0] and v[1]]
        st_ptax[st] = med([v[1] / v[0] for v in cs]) or 0.01

    for g in gn.itertuples():
        st = g.st
        if st not in STATE_FIPS:
            continue
        z = g.zip
        cf = STATE_FIPS[st] + str(g.cfips3).zfill(3)
        cb, metro = cbsa.get(cf, ("", False))
        flags = 0
        # rents by bedroom
        hud = safmr.get(z) or cfmr.get(cf)
        za0 = acs_z.get(z) or acs_c.get(cf) or [None] * 4
        if not hud:
            # no HUD file: shape bedroom rents from typical national ratios
            base = zori.get(z) or (za0[2] * 1.25 if za0[2] else None)
            if not base:
                continue
            hud = [base * m for m in (.78, .88, 1.12, 1.45, 1.65)]
        if z in zori:
            base = (hud[1] + hud[2]) / 2
            rent = [zori[z] * h / base for h in hud]
            flags |= 1
        else:
            rent = [h * 1.12 for h in hud]
        # home values by bedroom
        a = acs_z.get(z) or acs_c.get(cf) or [None] * 4
        mult = {1: .55, 2: .75, 3: 1.0, 4: 1.35, 5: 1.8}
        allv = zhvi.get(z) or (a[0] * 1.15 if a[0] else None)
        if not allv:
            continue
        home = []
        for b in range(1, 6):
            if z in zbr[b]:
                home.append(zbr[b][z])
                flags |= 4 if b == 3 else 0
            else:
                home.append(allv * mult[b])
        for b in range(1, 5):  # bedroom series can be noisy in small zips: keep them increasing
            home[b] = max(home[b], home[b - 1] * 1.05)
        if z in zhvi:
            flags |= 2
        # property tax rate
        pt = None
        za = acs_z.get(z)
        if za and za[0] and za[1] and za[0] > 30000:
            pt = za[1] / za[0]
            flags |= 8
        if not pt:
            ca = acs_c.get(cf)
            pt = ca[1] / ca[0] if ca and ca[0] and ca[1] else st_ptax[st]
        pt = min(max(pt, .001), .04)
        # price levels
        rp = (rpp_m.get(cb) if metro else None)
        if rp and "goods" in rp:
            flags |= 16
        else:
            rp = rpp_s.get(STATE_FIPS[st] + "000") or {}
        goods = rp.get("goods") or rp.get("all") or 100
        svc = rp.get("svc") or rp.get("all") or 100
        # childcare
        if cf in ndcp:
            cc = ndcp[cf] * static["childcare_inflate"]
            flags |= 32
        else:
            cc = nat_cc * svc / 100
        pop = (za[3] if za else None) or 0
        # what the money buys: price per sq ft (Redfin), homes per square mile (Census)
        rf = realtor.get(z)
        ppsf = rf[0] if rf else None
        sqft = rf[1] if rf else None
        if rf:
            flags |= 64
        sqft = round(sqft) if sqft else None
        lat, lon = num(g.lat), num(g.lon)
        row = [z, g.place, st, cf, cb if metro else "", round(lat, 3) if lat else None, round(lon, 3) if lon else None,
               int(pop)] + [round(x) for x in rent] + [round(x, -2) for x in home] + [round(pt * 100, 3), round(goods, 1),
               round(svc, 1), round(cc, -1), flags, round(ppsf) if ppsf else None, sqft]
        rows.append(row)
        if metro and cb:
            by_cbsa.setdefault(cb, []).append(row)

    cols = ["zip", "place", "st", "cfips", "cbsa", "lat", "lon", "pop", "r0", "r1", "r2", "r3", "r4",
            "h1", "h2", "h3", "h4", "h5", "ptax", "goods", "svc", "childcare", "flags", "ppsf", "sqft"]
    # metros: population-weighted centroid, median of zips, principal city's county for local taxes
    metros = []
    for cb, rs in by_cbsa.items():
        pop = sum(r[7] for r in rs) or len(rs) * 8000
        if pop < 50000:
            continue
        title = titles.get(cb, rs[0][1])
        city = title.split(",")[0].split("-")[0].strip()
        st = title.split(",")[-1].strip().split("-")[0][:2] if "," in title else rs[0][2]
        pc = [r for r in rs if r[1] == city and r[2] == st] or rs
        county = statistics.mode([r[3] for r in pc])
        wt = [r[7] or 1 for r in rs]
        wl = sum(wt)
        lat = sum((r[5] or 0) * w for r, w in zip(rs, wt)) / wl
        lon = sum((r[6] or 0) * w for r, w in zip(rs, wt)) / wl
        m = ["m" + cb, title, st, county, cb, round(lat, 3), round(lon, 3), pop]
        for i in range(8, 22):
            m.append(round(med([r[i] for r in rs]) or 0, 3 if i == 18 else 1))
        m.append(rs[0][22] & (1 | 2 | 16))
        m.append(med([r[23] for r in rs]))
        m.append(med([r[24] for r in rs]))
        m.append(city)
        metros.append(m)
    metros.sort(key=lambda m: -m[7])

    (OUT / "zips.json").write_text(json.dumps({"cols": cols, "rows": rows}, separators=(",", ":")))
    (OUT / "metros.json").write_text(json.dumps({"cols": cols + ["city"], "rows": metros}, separators=(",", ":")))
    LOG["counts"] = {"zips": len(rows), "metros": len(metros)}
    (OUT / "meta.json").write_text(json.dumps(LOG, indent=1))
    print(json.dumps(LOG["counts"]))


if __name__ == "__main__":
    try:
        main()
    except Exception:
        traceback.print_exc()
        sys.exit(1)
