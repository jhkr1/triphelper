#!/bin/sh
# 화면 흐름 스모크 테스트 (Playwright, web/e2e/). 개발 서버가 켜져 있어야 한다 (sh scripts/dev.sh).
# 사용: sh scripts/e2e.sh [테스트 이름 일부]
#   예) sh scripts/e2e.sh 플래너
# 브라우저: 컨테이너의 Alpine Chromium (없으면 설치한다. 컨테이너를 새로 만들면 다시 설치됨)
# 로그인하지 않은 새 브라우저에서 돌아 실제 계정·DB를 건드리지 않는다. 실패하면 web/e2e/.results/ 에 화면·기록이 남는다.
docker exec triphelper-dev sh -c 'command -v chromium >/dev/null || apk add --no-cache chromium >/dev/null' || exit 1
if ! curl -s -o /dev/null http://localhost:3000/; then
  echo "개발 서버가 꺼져 있어요 → sh scripts/dev.sh 로 켠 뒤 다시 실행하세요"
  exit 1
fi
MSYS_NO_PATHCONV=1 docker exec -w /app/web triphelper-dev npx playwright test ${1:+-g "$1"}
