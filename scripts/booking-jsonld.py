#!/usr/bin/env python3
"""Write one linked Schema.org @graph into each public/booking/*.html page (idempotent)."""
import json, re, pathlib
O = "https://www.romanimusic.com"
ORG = {"@type": "NonprofitOrganization", "@id": f"{O}/#organization", "name": "Romani Music", "url": f"{O}/",
       "logo": {"@type": "ImageObject", "url": f"{O}/booking/assets/logo-rm-striped.svg"},
       "email": "info@romanimusic.com",
       "address": {"@type": "PostalAddress", "addressLocality": "Amsterdam", "addressCountry": "NL"},
       "sameAs": ["https://gypsyjazzhub.com"]}
SITE = {"@type": "WebSite", "@id": f"{O}/#website", "name": "Romani Music", "url": f"{O}/", "inLanguage": "en",
        "publisher": {"@id": f"{O}/#organization"}}
AGENCY = {"@type": "EntertainmentBusiness", "@id": f"{O}/booking/#agency", "name": "Romani Music International Booking Agency",
          "description": "Amsterdam booking desk for four swing and jazz manouche acts.", "url": f"{O}/booking/",
          "email": "info@romanimusic.com",
          "address": {"@type": "PostalAddress", "addressLocality": "Amsterdam", "addressCountry": "NL"},
          "parentOrganization": {"@id": f"{O}/#organization"}}
ACTS = {"brady-winterstein-trio", "django-rosenberg-trio", "daniel-gueli-swing-orchestra", "marcia-bamberg"}
LD_RE = re.compile(r'[ \t]*<script type="application/ld\+json">.*?</script>\n?', re.S)

def graph(stem, html):
    title = re.search(r"<title>([^<]*)</title>", html).group(1).strip()
    desc_m = re.search(r'<meta name="description" content="([^"]*)"', html)
    path = "/booking/" if stem == "index" else f"/booking/{stem}"
    url = O + path
    page = {"@type": "AboutPage" if stem == "about" else "ContactPage" if stem == "contact" else "WebPage",
            "@id": f"{url}#webpage", "url": url, "name": title, "isPartOf": {"@id": f"{O}/#website"},
            "publisher": {"@id": f"{O}/#organization"}, "about": {"@id": f"{O}/booking/#agency"}}
    if desc_m: page["description"] = desc_m.group(1)
    nodes = [ORG, SITE, page, AGENCY]
    if stem in ACTS:
        gid = f"{url}#act"
        nodes.append({"@type": "MusicGroup", "@id": gid, "name": title.split(" — ")[0], "url": url,
                      "mainEntityOfPage": {"@id": f"{url}#webpage"}})
        page["mainEntity"] = {"@id": gid}
        page["about"] = {"@id": gid}
    elif stem == "index":
        page["mainEntity"] = {"@id": f"{O}/booking/#agency"}
    data = {"@context": "https://schema.org", "@graph": nodes}
    return '  <script type="application/ld+json">' + json.dumps(data, ensure_ascii=False).replace("<", "\\u003c") + "</script>\n"

for f in sorted(pathlib.Path("public/booking").glob("*.html")):
    html = f.read_text()
    block = graph(f.stem, html)
    html = LD_RE.sub("", html)
    html = html.replace("</head>", block + "</head>", 1)
    f.write_text(html)
    print("ok", f)
