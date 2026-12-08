#!/usr/bin/env python3
"""Submit this site's URLs to IndexNow after a deploy.

IndexNow is a single POST that tells participating search engines which URLs
changed, so they recrawl without waiting for the next scheduled crawl. Bing,
Yandex, Seznam and Naver share the endpoint; submitting to one forwards the
rest, so this only needs to send once.

Ownership is proven by the key file at the site root. That file must stay in
static/ exactly as downloaded, with no trailing newline added, or the engines
will reject the submission.

Usage:
  python scripts/indexnow.py                       # every URL in the sitemap
  python scripts/indexnow.py --urls /a/ /b/        # specific paths
  python scripts/indexnow.py --since 2026-12-01    # sitemap URLs changed since
  python scripts/indexnow.py --dry-run             # print, do not submit
"""
import argparse
import json
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone

HOST = "pixeldango.com"
ORIGIN = "https://" + HOST
KEY = "f57c507018394d45b9089779487be884"
KEY_LOCATION = ORIGIN + "/" + KEY + ".txt"
ENDPOINT = "https://api.indexnow.org/indexnow"
SITEMAP = ORIGIN + "/sitemap.xml"
BATCH = 10000


def fetch_sitemap(url):
    req = urllib.request.Request(url, headers={"User-Agent": "indexnow-script"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def parse_urls(xml_bytes, since=None):
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    root = ET.fromstring(xml_bytes)
    out = []
    for node in root.findall("sm:url", ns):
        loc = node.findtext("sm:loc", default="", namespaces=ns).strip()
        if not loc:
            continue
        if since:
            raw = node.findtext("sm:lastmod", default="", namespaces=ns).strip()
            if not raw:
                continue
            try:
                stamp = datetime.fromisoformat(raw.replace("Z", "+00:00"))
            except ValueError:
                continue
            if stamp.tzinfo is None:
                stamp = stamp.replace(tzinfo=timezone.utc)
            if stamp < since:
                continue
        out.append(loc)
    return out


def post(urls, dry_run):
    payload = {
        "host": HOST,
        "key": KEY,
        "keyLocation": KEY_LOCATION,
        "urlList": urls,
    }
    body = json.dumps(payload).encode("utf-8")
    if dry_run:
        print("[dry-run] would POST %d URLs to %s" % (len(urls), ENDPOINT))
        for u in urls[:10]:
            print("  " + u)
        if len(urls) > 10:
            print("  ... and %d more" % (len(urls) - 10))
        return 0
    req = urllib.request.Request(
        ENDPOINT,
        data=body,
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            code = r.status
            print("HTTP %d  submitted %d URLs" % (code, len(urls)))
            if code == 200:
                print("Accepted. Engines may take minutes to hours to refetch.")
            elif code == 202:
                print("Accepted, key validation pending.")
            return 0 if code in (200, 202) else 1
    except urllib.error.HTTPError as e:
        detail = e.read().decode("utf-8", "replace")[:300]
        print("HTTP %d  %s" % (e.code, detail))
        if e.code == 403:
            print("Key file missing or key mismatch. Check %s" % KEY_LOCATION)
        elif e.code == 422:
            print("URLs do not belong to the declared host, or the key format is wrong.")
        elif e.code == 429:
            print("Rate limited. Too many submissions in a short window; wait and retry.")
        return 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--urls", nargs="*", help="specific paths or full URLs")
    ap.add_argument("--since", help="only sitemap URLs with lastmod >= YYYY-MM-DD")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    since = None
    if args.since:
        since = datetime.fromisoformat(args.since).replace(tzinfo=timezone.utc)
        print("filtering sitemap by lastmod >= %s" % since.date())

    if args.urls:
        urls = []
        for u in args.urls:
            # Git Bash rewrites arguments starting with "/" into Windows paths
            # before Python sees them, so a bare "/privacy/" arrives as
            # "C:/.../privacy/". Reject anything that is not a path on this host
            # rather than submitting a malformed URL that returns HTTP 422.
            if u.startswith("http"):
                full = u
            elif u.startswith("/") and ":" not in u:
                full = ORIGIN + u
            else:
                print("skipping %r: pass an absolute URL or a path starting with '/', "
                      "and quote it so the shell does not rewrite it" % u)
                return 2
            urls.append(full)
    else:
        print("fetching %s" % SITEMAP)
        urls = parse_urls(fetch_sitemap(SITEMAP), since)

    if not urls:
        print("no URLs to submit")
        return 0

    print("%d URLs to submit" % len(urls))
    rc = 0
    for i in range(0, len(urls), BATCH):
        rc |= post(urls[i:i + BATCH], args.dry_run)
    return rc


if __name__ == "__main__":
    sys.exit(main())