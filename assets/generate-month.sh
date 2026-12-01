#!/bin/sh
# 달마다 식재료 세밀화 → 요리 실사 사진을 차례로 만든다. 이미 있는 것은 건너뛰므로 끊겨도 다시 돌리면 이어진다.
#   sh assets/generate-month.sh 12 1 2
cd "$(dirname "$0")/.."
export CUTOUT_WORKERS=${CUTOUT_WORKERS:-4}
for month in "$@"; do
  python assets/generate-cutouts.py ingredients "$month"
  PHOTO_MONTH="$month" python assets/generate-recipe-photos.py
  echo "== $month 월 끝"
done
