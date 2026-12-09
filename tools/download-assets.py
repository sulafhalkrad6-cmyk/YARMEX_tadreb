#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
YARMEX — (اختياري) تنزيل خطوط Cairo/Tajawal مرة واحدة لتظهر محلياً بدون إنترنت.
Tailwind والأيقونات مضمّنة أصلاً في المشروع (assets/tailwind.js و assets/icons.js).

التشغيل (يلزم اتصال بالإنترنت مرة واحدة فقط):
    python tools/download-assets.py

ما يفعله: ينزّل خطوط Cairo و Tajawal و Red Hat Mono إلى assets/fonts/.
  بدونه يعمل الموقع بالكامل لكن بخط النظام بدل Cairo/Tajawal.
"""
import os
import re
import sys
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")
FONTS = os.path.join(ASSETS, "fonts")

# نفس الروابط المستخدمة في صفحات الموقع
TAILWIND_URL = "https://cdn.tailwindcss.com?plugins=forms,container-queries"
FONT_CSS = {
    "fonts.css": "https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800"
                 "&family=Tajawal:wght@400;500;700&family=Red+Hat+Mono:wght@500;600&display=swap",
}

# Google تُرجع ملفات woff2 فقط للمتصفحات الحديثة، لذلك نعرّف الطلب كمتصفح Chrome
USER_AGENT = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
              "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36")


def fetch(url):
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()


def localize_css(css_text, fonts_dir, fetch_fn=fetch):
    """ينزّل كل ملف خط يذكره ملف CSS ويستبدل رابطه برابط محلي. يعيد (css, عدد الملفات)."""
    used_names = {}
    count = 0

    def replace(match):
        nonlocal count
        url = match.group(1).strip("'\"")
        name = os.path.basename(url.split("?")[0]) or "font.woff2"
        # تفادي تكرار الأسماء
        if name in used_names and used_names[name] != url:
            base, ext = os.path.splitext(name)
            name = "%s-%d%s" % (base, len(used_names), ext)
        used_names[name] = url
        target = os.path.join(fonts_dir, name)
        if not os.path.exists(target) or os.path.getsize(target) == 0:
            with open(target, "wb") as handle:
                handle.write(fetch_fn(url))
        count += 1
        return "url(%s)" % name

    localized = re.sub(r"url\((https://[^)]+)\)", replace, css_text)
    return localized, count


def main():
    os.makedirs(FONTS, exist_ok=True)
    step = 1
    total = len(FONT_CSS)
    for css_name, url in FONT_CSS.items():
        print("%d/%d  تنزيل الخطوط: %s ..." % (step, total, css_name))
        css_text = fetch(url).decode("utf-8")
        localized, count = localize_css(css_text, FONTS)
        if count == 0:
            sys.exit("لم يتم العثور على ملفات خطوط في %s" % css_name)
        with open(os.path.join(FONTS, css_name), "w", encoding="utf-8") as handle:
            handle.write(localized)
        print("     تم (%d ملف خط)" % count)
        step += 1
    print("\nانتهى بنجاح. الخطوط محفوظة محلياً، ويمكنك فصل الإنترنت.")


if __name__ == "__main__":
    try:
        main()
    except Exception as error:  # noqa: BLE001
        sys.exit("فشل التنزيل: %s\nتأكد من الاتصال بالإنترنت ثم أعد المحاولة." % error)
