#!/usr/bin/env python3
"""ARK-1230-STAFF-A2 · 직원 홈페이지 정적 화면 생성기.
사용: python3 tools/a2/build.py            (저장소 루트에서)
  - tools/a2/src/*.html : 청라푸르지오.site 화면 원본(번호는 만들 때 이 사이트 번호로 바뀐다)
  - tools/a2/site_config.py  : 이 사이트만의 번호 · 주소 · 색 · 순서 · 글
  - 결과                 : public/*.html · public/a2/a2.css · public/a2/a2.js · src/a2/chrome.ts
판매 상태 · 행사(src/ark1226)를 고치면 이 스크립트를 다시 돌린다."""
import json, pathlib, re, subprocess, sys, tempfile, html as H
HERE = pathlib.Path(__file__).resolve().parent
ROOT = pathlib.Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else HERE.parent.parent
sys.path.insert(0, str(HERE)); sys.dont_write_bytecode = True
import site_config as S
SRC, PUB, V = HERE / "src", ROOT / "public", "20261230a"
DIG = S.TEL.replace("-", "")
LEN3D = {"84a": "2분 41초", "84b": "2분 44초", "84c": "2분 41초", "84d": "2분 48초", "103a": "2분 51초"}
YT = {"inOqaFSahHA": "84a", "nVyLCjwMWxM": "84b", "SQo-x_ZrPn8": "84c", "ABMJsE1TQmg": "84d", "D5hZ0DjIRzM": "103a"}
NAME3D = {"84a": "84㎡A", "84b": "84㎡B", "84c": "84㎡C", "84d": "84㎡D", "103a": '<bdi class="nb">103㎡A</bdi>'}

def vd(k, eager=False):
    return (f'<a class="vd" href="/a2/3d/{k}.mp4" data-video data-track="video_click"><span class="vd-i"><img aria-hidden="true" src="/a2/yt/{k}.webp" alt="" width="720" height="405" loading="lazy" decoding="async"></span>'
            f'<b>{NAME3D[k]} {S.VD_LABEL}</b><small>{LEN3D[k]} · 소리 있음</small></a>')

def client_json():
    """src/ark1226 의 값을 그대로 읽어 #ark1226-data 로 넣는다."""
    st = (ROOT / "src/ark1226/state.ts").read_text()
    st = re.sub(r"^import .*$", "", st, flags=re.M)
    with tempfile.TemporaryDirectory() as t:
        t = pathlib.Path(t)
        (t / "events.ts").write_text((ROOT / "src/ark1226/events.ts").read_text())
        (t / "state.ts").write_text(f'import {{ EVENTS }} from "./events.ts";\nconst PROJECT_PHONE_DISPLAY="{S.TEL}";const kstStamp=()=>"";\n' + st + "\nprocess.stdout.write(clientData());")
        return subprocess.run(["node", "--no-warnings", "--experimental-strip-types", str(t / "state.ts")], check=True, capture_output=True, text=True).stdout

def common(s):
    """원본 화면 → 이 사이트 화면. 번호 · 영상 · 다른 사이트 안내 · 접수 방식만 바꾼다."""
    s = re.sub(r'<a class="vd" href="https://youtu\.be/([\w-]+)".*?</a>', lambda m: vd(YT[m[1]]) if m[1] in YT else "", s, flags=re.S)
    s = re.sub(r'<p class="nts w"[^>]*>(?:(?!</p>).)*?xn--oi2bj1bg5twzasy72kx8fj1ipxj(?:(?!</p>).)*</p>', "", s, flags=re.S)
    s = re.sub(r'<a [^>]*href="https://www\.arkone-prugio\.com[^"]*"[^>]*>(.*?)</a>', r"\1", s, flags=re.S)
    s = re.sub(r'<section class="ds w ask-in" data-ask hidden>.*?</section>', "", s, flags=re.S)
    s = s.replace("18333872", DIG).replace("1833-3872", S.TEL)
    s = re.sub(r'alt="청라 아크원 푸르지오 ([^"]+)"', lambda m: f'alt="{S.alt(m[1])}"', s)
    s = s.replace("홍보영상 · 소식", "영상 · 소식").replace("홍보영상·소식", "영상·소식")
    if not S.REGISTER:
        s = re.sub(r'<a class="lk" href="/register[^"]*"[^>]*>관심고객등록[^<]*</a>', "", s)
        s = re.sub(r'<li><a href="/register"[^>]*>관심고객등록</a></li>', "", s)
        s = s.replace("/register?product=commercial", "/visit").replace("방문 · 등록", "방문 안내").replace("관심고객등록은", "방문예약은")
    return s

def head(path, title, desc, extra="", ld=()):
    url = S.ORIGIN + ("/" if path == "/" else path)
    e = H.escape
    graph = [{"@type": "WebPage", "@id": url + "#webpage", "url": url, "name": title, "description": desc, "inLanguage": "ko-KR", "dateModified": "2026-12-30"}]
    if path == "/":
        graph.insert(0, {"@type": "WebSite", "@id": S.ORIGIN + "/#website", "name": S.SITE_NAME, "url": S.ORIGIN + "/", "inLanguage": "ko-KR"})
    else:
        graph.append({"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "홈", "item": S.ORIGIN + "/"}, {"@type": "ListItem", "position": 2, "name": S.PAGES[path[1:]][0], "item": url}]})
    graph += list(ld)
    return ('<!doctype html><html lang="ko" translate="no" class="notranslate"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="google" content="notranslate">'
        f'<meta name="google-site-verification" content="{S.GOOGLE}"><meta name="naver-site-verification" content="{S.NAVER}"><title>{e(title)}</title><meta name="description" content="{e(desc)}"><meta name="robots" content="index,follow"><meta name="theme-color" content="{S.THEME}">'
        f'<link rel="canonical" href="{url}"><meta property="og:url" content="{url}"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:type" content="website"><meta property="og:site_name" content="{e(S.SITE_NAME)}"><meta property="og:locale" content="ko_KR"><meta property="og:image" content="{S.ORIGIN}/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">'
        '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False).replace("<", "\\u003c") + '</script>'
        '<link rel="icon" type="image/png" sizes="144x144" href="/g-icon-144.png?v=20261009"><link rel="apple-touch-icon" href="/g-icon-180.png">'
        f'<script src="/a2/schedule.js?v={V}"></script>{extra}<link rel="stylesheet" href="/a2/a2.css?v={V}"><link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>'
        '<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2.0.5/fonts/static/woff2/SUIT.css" integrity="sha384-mMsv9ePXdDSZ5/ow3/9MfU9yh0kB3kl9FhTuYEPbeOmoJWs1mpXtQ2AlPvHVDLqs" crossorigin="anonymous" media="print" onload="this.media=\'all\'">'
        f'<script type="module" src="/app.js?v={V}"></script><script defer src="/a2/a2.js?v={V}"></script></head>')

def header(src):
    h = common(re.search(r'<header class="header">.*?</header>', src, re.S)[0])
    h = re.sub(r'(<div class="nt"[^>]*>).*?</div>', lambda m: m[1] + "".join(f'<a{" class=is-on" if i == 0 else ""} href="{u}">{t}</a>' for i, (u, t) in enumerate(S.NOTICE)) + "</div>", h, flags=re.S)
    mn = re.search(r'<div class="mn">(.*?)</div><div class="mn-ft">', h, re.S)
    groups = re.findall(r'<div><p>.*?</ul></div>', mn[1], re.S)
    h = h.replace(mn[1], "".join(groups[i] for i in S.MENU))
    return h

def footer():
    links = "".join(f'<a href="{u}">{t}</a>' for u, t in (("/information", "청약안내"), ("/media", "영상·소식"), ("/privacy", "개인정보 처리방침"), ("#main", "맨 위로 ↑")))
    mid = '<a href="/register">관심고객등록</a>' if S.REGISTER else '<a href="/unit">유닛 · 평면</a>'
    return (f'<footer class="ft"><div><img src="/brand/prugio-bi.png" alt="PRUGIO 워드마크" width="763" height="135" loading="lazy"><p>청라 아크원 푸르지오</p><a href="tel:{DIG}" data-track="phone_click">{S.TEL}</a><div class="ft-l">{links}</div><p>사업 정보는 최종 공급자료를 기준으로 확인해 주세요.</p></div></footer>',
            f'<nav class="bar" aria-label="빠른 메뉴"><a href="/visit">방문예약(필수)</a>{mid}<a href="tel:{DIG}" data-track="phone_click">전화<small>{S.TEL}</small></a></nav>')

def page(path, title, desc, hdr, main, scripts="", extra="", ld=()):
    ft, bar = footer()
    reg = ' data-register="on"' if S.REGISTER else ""
    return (head(path, title, desc, extra, ld) + f'<body class="{S.ID}" data-page="{path.strip("/") or "home"}"><a class="skip" href="#main">본문 바로가기</a>' + hdr + main + ft + bar + scripts
        + f'<script id="ark1226-data" type="application/json">{DATA}</script><script src="/ark1226.js?v=20261227a" defer></script><script src="/ark-popup-wo30.js?v=20261227b" data-phone="{S.TEL}" data-visit="on"{reg} defer></script></body></html>')

def qa(items):
    return "".join(f"<details><summary><h3>{q}</h3></summary><div><p>{a}</p></div></details>" for q, a in items)

def home(src, hdr):
    secs = {re.search(r'id="([\w-]+)"', x)[1]: x for x in re.findall(r'<section class="sec.*?</section>', src, re.S)}
    out = []
    for i, k in enumerate(S.ORDER):
        x = common(secs[k]); en, ttl, ld = S.HEADS[k]
        x = re.sub(r'<p class="lb" lang="en">.*?</p>', f'<p class="lb" lang="en">{i+1:02d} {en}</p>', x, count=1)
        x = re.sub(r'(<h2 class="ttl"[^>]*>).*?</h2>', lambda m: m[1] + ttl + "</h2>", x, count=1, flags=re.S)
        if ld: x = re.sub(r'(<h2 class="ttl"[^>]*>.*?</h2>)(<p class="ld">.*?</p>)?', lambda m: f'{m[1]}<p class="ld">{ld}</p>' + ("" if k != "lv1-unit" else ""), x, count=1, flags=re.S)
        x = re.sub(r'^<section class="sec(?: sec--s)?( nw)?"', lambda m: f'<section class="sec{" sec--s" if i % 2 else ""}{m[1] or ""}"', x)
        if k == "lv1-now": x = x.replace('<li class="bd-v"></li>', f'<li class="bd-v">{vd(S.NOW_3D)}</li>')
        if k == "lv1-unit": x = re.sub(r'(<div class="rail"[^>]*>).*?</div>(?=<div class="two")', lambda m: m[1] + "".join(vd(c) for c in S.RAIL) + "</div>", x, count=1, flags=re.S)
        if k == "lv1-visit":
            x = re.sub(r'(<div class="qa">).*?(<details id="v112-role">)', lambda m: m[1] + qa(S.FAQ) + m[2], x, flags=re.S)
        out.append(x)
    hero = re.search(r'<section class="hero".*?</section>', src, re.S)[0]
    hero = re.sub(r'<div class="hero__tx w">.*?</div></section>', lambda m: S.HERO + "</section>", hero, flags=re.S)
    extra = '<link rel="preload" as="image" href="/a2/img/hero_m.webp" media="(max-width: 767px)" fetchpriority="high"><link rel="preload" as="image" href="/media/r35/hero_bg.v4.webp" media="(min-width: 768px)" fetchpriority="high">'
    faq = {"@type": "FAQPage", "@id": S.ORIGIN + "/#faq", "mainEntity": [{"@type": "Question", "name": re.sub("<.*?>", "", q), "acceptedAnswer": {"@type": "Answer", "text": re.sub("<.*?>", "", a)}} for q, a in S.FAQ]}
    return page("/", S.TITLE, S.DESC, hdr, f'<main id="main">{hero}{"".join(out)}</main>', "", extra, [faq])

def media_body(main):
    cards = "".join(vd(k) for k in S.RAIL)
    clips = [("star", "스타필드 청라 공사 현장", "공사 중 · 2028년 개장 예정 · 영상 드세담(D-SeDam) 2026.12.28 촬영", 810, 1080), ("dome", "위에서 내려다본 돔구장", "공사 중 · 2만 1,000석 계획 · 영상 드세담(D-SeDam) 2026.12.28 촬영", 560, 720), ("crane", "크레인이 둘러싼 돔구장", "공사 중 · 영상 드세담(D-SeDam) 2026.12.28 촬영", 1280, 720), ("drone", "청라국제업무단지 일대", "상공 약 200m 드론 촬영(2025.7.23) · 재생 속도 4.5배 · 현재 모습과 다를 수 있습니다", 960, 720)]
    vids = "".join(f'<figure class="pic"><span class="fv"><img src="/a2/now/{k}.webp" alt="{t}" width="{w}" height="{h}" loading="lazy" decoding="async"><video data-src="/a2/now/{k}.mp4" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video></span><figcaption><b>{t}</b><br>{c}</figcaption></figure>' for k, t, c, w, h in clips)
    first = f'<section class="ds w"><h2 class="sub">아파트 유닛 3D 영상</h2><p class="nts">누르면 이 화면에서 바로 재생됩니다. 3D 연출 영상이며 실제 시공과 다를 수 있습니다.</p><div class="rail" tabindex="0" role="group" aria-label="아파트 유닛 3D 영상">{cards}</div></section><section class="ds w"><h2 class="sub">청라 현장 영상</h2><div class="nd">{vids}</div></section>'
    main = re.sub(r'<section class="ds w"><figure class="pic"><a href="https://youtu\.be/OPf_5C5WaJY".*?</section>', lambda m: first, main, count=1, flags=re.S)
    main = re.sub(r'<details><summary><h3>[^<]*사업주체 홍보영상은.*?</details>', lambda m: qa([("유닛 3D 영상은 어디서 볼 수 있나요?", "이 페이지와 평면타입 페이지에서 바로 재생됩니다. 84㎡A · B · C · D, 103㎡A 영상을 볼 수 있고, 103㎡B는 평면도로 확인하실 수 있습니다.")]), main, flags=re.S)
    return main

def sub(k, hdr):
    src = (SRC / f"{k}.html").read_text(); name, lede = S.PAGES[k]
    raw = re.search(r'<main id="main">.*?</main>', src, re.S)[0]
    if k == "media": raw = media_body(raw)
    main = common(raw)
    if k == "unit": main = main.replace('<div id="103B" class="two" data-panel="103B" role="tabpanel" aria-label="103㎡B"><div></div><div>', '<div id="103B" class="one" data-panel="103B" role="tabpanel" aria-label="103㎡B"><div>')
    main = re.sub(r'(<header class="dh w">.*?</h1>)(<p>.*?</p>)?</header>', lambda m: f'{m[1]}<p>{lede}</p></header>', main, count=1, flags=re.S)
    keep = "".join(m[0] for m in re.finditer(r'<script[^>]*src="(/cm/cmd|/ot/otd|/a2/cost-ui)[^"]*"[^>]*></script>', src))
    # 위젯 시작용 인라인 스크립트가 있으면 함께 옮긴다
    extra = f'<link rel="stylesheet" href="/b103.css?v={V}">' if "/b103.css" in src else ""
    active = hdr.replace(f'<li><a href="/{k}">', f'<li><a href="/{k}" aria-current="page">')
    return page("/" + k, S.title(name), S.desc(name, lede), active, main, keep, extra)

def css():
    s = (SRC / "a2.base.css").read_text()
    s = re.sub(r"\n/\* 인트로: 첫 직접 방문만 \*/.*?(?=\n/\* 넓은 화면)", "", s, flags=re.S)
    s = re.sub(r"\n/\* 안내 봇 \*/.*?(?=\n/\* 상세 머리)", "", s, flags=re.S).replace("body:has(.ask-b) .hero{padding-bottom:72px}\n", "")
    for a, b in S.COLORS.items(): s = re.sub(re.escape(a) + r"\b", b, s, flags=re.I)
    s = re.sub(r"rgba\(3,\s*43,\s*32,", f"rgba({S.DARK_RGB},", s)
    return s + "\n" + (HERE / "common.css").read_text() + "\n" + (HERE / "theme.css").read_text()

def js():
    s = (SRC / "a2.base.js").read_text()
    a, b = s.index("  // 인트로는 광고 주소가 아닌"), s.index("  function later(fn)")
    c = s.index("  if (seen || ad || reduced || location.hash)")
    s = s[:a] + s[b:c] + "  later(heroVideo);\n})();\n"
    return s.replace("  // 현장 영상: 화면에", (HERE / "video-dialog.js").read_text() + "\n  // 현장 영상: 화면에").replace("메인 인트로와 영상", "3D 영상 창 · 메인 영상")

DATA = client_json()
def main():
    index = (SRC / "index.html").read_text(); hdr = header(index); pages = {"index.html": home(index, hdr)}
    for k in S.PAGES: pages[f"{k}/index.html"] = sub(k, hdr)
    bad = re.compile(r"1833|3872|youtu|xn--oi2bj1b|arkone-prugio\.(com|site)|HUMANE|아크윈|/a2/ask|prereg" + ("" if S.REGISTER else r"|/register|관심고객"))
    for n, t in pages.items():
        m = bad.search(t)
        if m: sys.exit(f"중단: {n} 에 금지 항목 {t[max(0, m.start()-80):m.end()+60]!r}")
        f = PUB / n; f.parent.mkdir(parents=True, exist_ok=True); f.write_text(t)
    (PUB / "a2").mkdir(exist_ok=True); (PUB / "a2/a2.css").write_text(css()); (PUB / "a2/a2.js").write_text(js())
    ft, bar = footer(); out = ROOT / "src/a2"; out.mkdir(exist_ok=True)
    (out / "chrome.ts").write_text("// tools/a2/build.py 가 만든 파일. 직접 고치지 않는다.\n" + "".join(f"export const {n} = {json.dumps(v, ensure_ascii=False)};\n" for n, v in (("A2_HEADER", hdr), ("A2_FOOTER", ft + bar), ("A2_CLASS", S.ID), ("A2_VERSION", V))))
    paths = ["/"] + ["/" + k for k in S.PAGES] + ["/visit", "/event"] + (["/register"] if S.REGISTER else [])
    (PUB / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"  <url><loc>{S.ORIGIN}{p}</loc><lastmod>2026-12-30</lastmod></url>\n" for p in paths) + "</urlset>\n")
    print("ok", S.ID, len(pages))
main()
