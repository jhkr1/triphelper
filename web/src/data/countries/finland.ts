// finland 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "finland",
  "countryCode": "fi",
  "isoNumeric": 246,
  "center": { "lat": 60.17, "lng": 24.94 },
  "name": "핀란드",
  "nameEn": "Finland",
  "keywords": ["핀란드", "finland", "suomi", "헬싱키", "helsinki", "로바니에미", "rovaniemi", "라플란드", "lapland", "오로라", "산타 마을"],
  "flag": "🇫🇮",
  "languageCode": "fi-FI",
  "summary": "헬싱키의 디자인 거리와 라플란드의 오로라, 사우나를 즐기는 핀란드 여행 가이드.",
  "currency": { "code": "EUR", "name": "유로", "symbol": "€" },
  "manners": [
    { "title": "사우나 예절", "description": "공용 사우나는 남녀가 따로 쓰고 보통 수영복 없이 들어갑니다. 들어가기 전에 샤워하고, 앉을 때는 작은 수건이나 깔개를 깔아요. 수영복을 입어야 하는 곳도 있으니 안내를 확인하세요." },
    { "title": "조용함과 거리 두기", "description": "핀란드 사람들은 대중교통에서 조용히 지내고, 줄을 설 때도 간격을 넉넉히 둡니다. 큰 소리로 통화하는 것은 피하세요." },
    { "title": "팁 문화", "description": "팁을 주지 않아도 됩니다. 요금에 서비스료가 들어 있고, 아주 만족했을 때 잔돈을 남기는 정도입니다." },
    { "title": "모두의 권리", "description": "핀란드에서는 누구나 자연 속을 걷고 베리와 버섯을 딸 수 있습니다. 다만 남의 집 마당 가까이는 가지 말고, 쓰레기는 모두 가져오세요." }
  ],
  "souvenirs": [
    { "title": "마리메꼬", "description": "큰 꽃무늬로 유명한 핀란드 디자인 브랜드입니다. 천 가방, 컵, 냅킨처럼 가벼운 제품이 선물로 인기입니다." },
    { "title": "무민 굿즈", "description": "무민은 핀란드 작가 토베 얀손이 만든 캐릭터입니다. 머그컵, 인형, 그림책을 공항과 시내 전문 매장에서 살 수 있습니다." },
    { "title": "그릇", "description": "이딸라와 아라비아 같은 핀란드 그릇 브랜드는 시내 매장과 아웃렛에서 살 수 있습니다." },
    { "title": "초콜릿과 살미아키", "description": "파란 포장의 밀크 초콜릿과 짭짤한 감초 사탕(살미아키)은 마트에서 쉽게 살 수 있습니다. 살미아키는 맛이 독특하니 작은 봉지로 먼저 맛보세요." }
  ],
  "market": [
    { "title": "슈퍼마켓", "description": "K-마켓·K-시티마켓, S-마켓·프리스마(Prisma), 리들(Lidl)에서 장을 볼 수 있습니다. 큰 마트는 늦게까지 열고 일요일에도 여는 곳이 많습니다." },
    { "title": "술 사기", "description": "마트에서는 도수가 낮은 술만 팔고, 도수가 높은 술은 국영 주류 상점 알코(Alko)에서만 살 수 있습니다." },
    { "title": "약국", "description": "핀란드는 진통제·감기약 같은 일반 약도 약국(Apteekki)에서만 팝니다. 마트에는 없으니 약국을 찾으세요." },
    { "title": "마켓 광장과 시장 건물", "description": "헬싱키 항구 앞 마켓 광장(카우파토리)과 옆의 오래된 시장 건물에서 연어 수프, 베리, 기념품을 살 수 있습니다." }
  ],
  "essentials": [
    { "title": "전기 어댑터", "description": "핀란드는 C·F 타입 콘센트(230V, 50Hz)를 써서 한국 플러그를 그대로 쓸 수 있습니다." },
    { "title": "헬싱키 교통", "description": "헬싱키 공항에서 시내 중앙역까지 기차로 30분쯤 걸립니다. 공항부터 시내까지 버스·트램·기차·페리를 함께 쓰는 표는 HSL 앱에서 살 수 있습니다." },
    { "title": "겨울 방한", "description": "라플란드의 겨울은 영하 20도 아래로 내려가기도 합니다. 내복, 두꺼운 양말, 방한 장갑과 모자, 미끄럼 방지 신발을 챙기세요. 오로라 투어는 방한복을 빌려주는 곳이 많습니다." },
    { "title": "여행자 보험", "description": "솅겐 지역 여행에는 의료비를 보장하는 여행자 보험을 권합니다." },
    { "title": "여행경보 확인", "description": "출발 전 외교부 해외안전여행 누리집(0404.go.kr)에서 최신 여행경보와 안전 정보를 확인하세요." },
    { "title": "여행하기 좋은 시기", "description": "6월~8월은 해가 거의 지지 않아 헬싱키와 호수 지방을 다니기 좋습니다. 라플란드의 눈과 오로라는 12월~3월이 좋고, 오로라는 9월부터 볼 수 있습니다." }
  ],
  "visa": [
    { "title": "무비자 입국 (솅겐 90일)", "description": "한국인은 관광 목적으로 솅겐 지역 전체에서 180일 중 최대 90일까지 비자 없이 머물 수 있으며, 다른 솅겐 국가에서 머문 날도 함께 셉니다. 여권은 솅겐 지역을 떠나는 날로부터 3개월 이상 남아 있어야 하고 발급된 지 10년이 지나지 않아야 합니다. 입국 때 유럽 출입국 시스템(EES)에 지문과 얼굴 사진을 등록합니다. 사전 여행 허가(ETIAS)는 시행 전이며(시행되면 신청비 20유로, 18세 미만·70세 이상 면제) 출발 전 공식 사이트(travel-europe.europa.eu)에서 시행 여부를 확인하세요.", "sources": [{ "url": "https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/european-travel-information-authorisation-system_en", "checked": "2026-11-30" }, { "url": "https://home-affairs.ec.europa.eu/news/main-differences-between-ees-and-etias-what-travellers-need-know-2026-04-28_en", "checked": "2026-11-30" }, { "url": "https://home-affairs.ec.europa.eu/news/european-travel-authorisation-etias-will-cost-eur-20-2025-07-17_en", "checked": "2026-11-30" }] }
  ],
  "cities": [
    { "name": "Helsinki", "nameKo": "헬싱키" },
    { "name": "Rovaniemi", "nameKo": "로바니에미" },
    { "name": "Turku", "nameKo": "투르쿠" },
    { "name": "Tampere", "nameKo": "탐페레" }
  ],
  "phraseSet": "finnish",
  "profile": {
    "capitalKo": "헬싱키",
    "region": "Europe · Northern Europe",
    "regionKo": "유럽 · 북유럽",
    "population": 5640000,
    "languagesKo": ["핀란드어", "스웨덴어"],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
