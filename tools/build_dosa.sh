#!/bin/sh
# 도사님께 물어봐 (askdosa.com) 배포용 폴더 만들기 — 한국전통운세 엔진 · 글 · 상담을 그대로 나눠 씀
# 쓰는 법: sh tools/build_dosa.sh [../askdosa]
set -e
SRC=$(cd "$(dirname "$0")/.." && pwd); OUT=${1:-$SRC/../askdosa}
# 합치다 남은 충돌 표시(<<<<<<< / >>>>>>>)가 있으면 만들지 않습니다 (2026-12-17 사고 뒤)
if (cd "$SRC" && git grep -l -E '^(<<<<<<<|>>>>>>>) ' -- js css data '*.html' >/dev/null 2>&1); then echo "충돌 표시가 남아 있습니다 — 멈춤"; exit 1; fi
for f in "$SRC"/js/*.js; do node --check "$f" || { echo "문법 오류: $f — 멈춤"; exit 1; }; done
mkdir -p "$OUT"
find "$OUT" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
(cd "$SRC" && git ls-files) | grep -Ev '^(node_modules|app-android|app-ios|intro|test|tools)/|^(index\.html|CNAME|codemagic\.yaml|package(-lock)?\.json)$|^icons/android_|^dosa/' | while read f; do mkdir -p "$OUT/$(dirname "$f")"; cp "$SRC/$f" "$OUT/$f"; done
mv "$OUT/dosa.html" "$OUT/index.html"
cp "$SRC/dosa/privacy.html" "$SRC/dosa/terms.html" "$SRC/dosa/s.html" "$OUT/"   # 도사님께 물어봐 이름의 개인정보처리방침 · 이용약관
# 앱 껍데기(안드로이드 · 아이폰) + 아이폰 빌드 설정 — dosa/ 안의 것을 저장소 맨 위로 (2026-12-16)
(cd "$SRC" && git ls-files dosa/app-android dosa/app-ios) | while read f; do g=${f#dosa/}; mkdir -p "$OUT/$(dirname "$g")"; cp "$SRC/$f" "$OUT/$g"; done
cp "$SRC/dosa/codemagic.yaml" "$OUT/codemagic.yaml"
echo askdosa.com > "$OUT/CNAME"
du -sh "$OUT" | cut -f1
