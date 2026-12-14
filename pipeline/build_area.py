"""Build site/data/areas.json: outdoor amenities and weather for each metro area.

Run after build_data.py (it reads site/data/metros.json):
    python pipeline/build_area.py [--max-minutes 300]

- Amenities: OpenStreetMap counts within 25 miles of the metro's population center,
  via the public Overpass API (parks, beaches, named lakes, hiking routes, golf courses,
  ocean coastline) and ski areas within 60 miles.
- Weather: Open-Meteo historical archive, daily data for the last 3 full years.
The script is resumable: it keeps what areas.json already has and fills in what's missing,
biggest metros first, saving as it goes.
"""
import json, sys, time, datetime, argparse, subprocess
from pathlib import Path
import requests

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "site" / "data"
UA = {"User-Agent": "cost-of-living-compare area build (github actions)"}
OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter",
            "https://overpass.private.coffee/api/interpreter"]
R = 40234  # 25 miles in meters

AMEN = [  # key, overpass selector, radius
    ("parks", 'nwr["leisure"="park"]', R),
    ("beaches", 'nwr["natural"="beach"]', R),
    ("lakes", 'nwr["natural"="water"]["water"="lake"]["name"]', R),
    ("trails", 'relation["route"="hiking"]', R),
    ("golf", 'nwr["leisure"="golf_course"]', R),
    ("coast", 'way["natural"="coastline"]', R),
    ("ski", 'nwr["landuse"="winter_sports"]', 96560),
]


def overpass(lat, lon):
    """One small count query per amenity: big combined queries time out for large metros."""
    out = {}
    for i, (k, sel, rad) in enumerate(AMEN):
        q = f"[out:json][timeout:90];{sel}(around:{rad},{lat},{lon});out count;"
        for attempt in range(3):
            url = OVERPASS[(i + attempt) % len(OVERPASS)]
            try:
                r = requests.post(url, data={"data": q}, headers=UA, timeout=120)
                if r.status_code in (429, 502, 503, 504):
                    raise ValueError(f"HTTP {r.status_code}")
                r.raise_for_status()
                out[k] = int(next(e for e in r.json()["elements"] if e.get("type") == "count")["tags"]["total"])
                break
            except Exception as e:  # noqa: BLE001
                print(f"    overpass {k} {url} failed: {e}", flush=True)
                time.sleep(10 * (attempt + 1))
        else:
            return None
        time.sleep(1)
    return out


def weather(lat, lon):
    y = datetime.date.today().year
    url = ("https://archive-api.open-meteo.com/v1/archive"
           f"?latitude={lat}&longitude={lon}&start_date={y - 3}-01-01&end_date={y - 1}-12-31"
           "&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,snowfall_sum,sunshine_duration,daylight_duration"
           "&temperature_unit=fahrenheit&precipitation_unit=inch&timezone=auto")
    for attempt in range(4):
        try:
            r = requests.get(url, headers=UA, timeout=240)
            if r.status_code == 429:
                time.sleep(60 * (attempt + 1))
                continue
            r.raise_for_status()
            d = r.json()["daily"]
            n = len(d["time"])
            yrs = n / 365.25
            ok = lambda v: v is not None  # noqa: E731
            sunny = sum(1 for s, dl in zip(d["sunshine_duration"], d["daylight_duration"]) if ok(s) and dl and s / dl >= .6)
            rainy = sum(1 for p in d["precipitation_sum"] if ok(p) and p >= .04)
            snowy = sum(1 for p in d["snowfall_sum"] if ok(p) and p >= .4)  # snowfall in inches when precip unit is inch
            hot = sum(1 for t in d["temperature_2m_max"] if ok(t) and t >= 90)
            jul = [t for day, t in zip(d["time"], d["temperature_2m_max"]) if day[5:7] == "07" and ok(t)]
            jan = [t for day, t in zip(d["time"], d["temperature_2m_min"]) if day[5:7] == "01" and ok(t)]
            return {"sunny": round(sunny / yrs), "rainy": round(rainy / yrs), "snowy": round(snowy / yrs),
                    "hot": round(hot / yrs), "julHi": round(sum(jul) / len(jul)), "janLo": round(sum(jan) / len(jan)),
                    "years": f"{y - 3}-{y - 1}"}
        except Exception as e:  # noqa: BLE001
            print(f"    weather failed: {e}", flush=True)
            time.sleep(10)
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--max-minutes", type=float, default=300)
    a = ap.parse_args()
    stop = time.time() + a.max_minutes * 60
    mets = json.loads((OUT / "metros.json").read_text())
    c = mets["cols"]
    rows = sorted(mets["rows"], key=lambda r: -(r[c.index("pop")] or 0))
    path = OUT / "areas.json"
    areas = json.loads(path.read_text()) if path.exists() else {}
    def save(push=False):
        path.write_text(json.dumps(areas, separators=(",", ":")))
        if push:  # commit partial progress so a slow or cancelled run keeps what it got
            subprocess.run("git add site/data/areas.json && (git diff --cached --quiet || "
                           "(git commit -qm 'Parks, outdoors and weather: partial' && git pull -q --rebase && git push -q))",
                           shell=True, cwd=ROOT)

    # pass 1: weather (fast, reliable); pass 2: OpenStreetMap counts (slow)
    for kind, fn, pause in (("sunny", weather, 1), ("parks", overpass, 2)):
        done = 0
        for r in rows:
            if time.time() > stop:
                print("time limit reached, saving progress", flush=True)
                break
            cb, lat, lon = r[c.index("cbsa")], r[c.index("lat")], r[c.index("lon")]
            cur = areas.setdefault(cb, {})
            if kind in cur:
                continue
            got = fn(lat, lon)
            time.sleep(pause)
            if got:
                cur.update(got)
                done += 1
                print(f"  {kind} {r[1]}: {got}", flush=True)
                if done % 10 == 0:
                    save(push=done % 50 == 0)
        save(push=True)
    path.write_text(json.dumps(areas, separators=(",", ":")))
    have = sum(1 for v in areas.values() if "parks" in v and "sunny" in v)
    print(f"areas complete for {have} of {len(rows)} metros", flush=True)


if __name__ == "__main__":
    sys.exit(main())
