// uzbekistan 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "uzbekistan",
  "countryCode": "uz",
  "isoNumeric": 860,
  "center": { "lat": 41.31, "lng": 69.28 },
  "name": "우즈베키스탄",
  "nameEn": "Uzbekistan",
  "keywords": ["우즈베키스탄", "uzbekistan", "타슈켄트", "tashkent", "사마르칸트", "samarkand", "부하라", "bukhara", "히바", "khiva", "실크로드"],
  "flag": "🇺🇿",
  "languageCode": "uz-UZ",
  "summary": "푸른 돔의 모스크와 실크로드 옛 도시를 기차로 잇는 우즈베키스탄 여행 가이드.",
  "currency": { "code": "UZS", "name": "우즈베키스탄 숨", "symbol": "soʻm" },
  "manners": [
    { "title": "모스크·영묘 예절", "description": "모스크와 영묘에 들어갈 때는 어깨와 무릎을 가리고, 여성은 스카프를 챙기면 좋습니다. 기도 중인 사람 앞을 지나가거나 촬영하지 마세요." },
    { "title": "인사와 손님 대접", "description": "오른손을 가슴에 얹고 가볍게 고개를 숙이는 인사를 많이 합니다. 차나 빵(논)을 권하면 조금이라도 받는 것이 예의이며, 빵은 뒤집어 놓거나 바닥에 두지 않습니다." },
    { "title": "사진 촬영", "description": "현지인, 특히 여성을 찍을 때는 먼저 허락을 구하세요. 군사 시설, 국경, 정부 건물은 촬영하지 마세요." },
    { "title": "흥정", "description": "바자르(시장)와 기념품 가게에서는 흥정이 자연스럽습니다. 웃으면서 가격을 물어보고, 정한 값은 지키세요." }
  ],
  "souvenirs": [
    { "title": "수자니 자수", "description": "손으로 수놓은 큰 천(수자니)은 우즈베키스탄을 대표하는 공예품입니다. 벽걸이, 쿠션 커버, 가방으로도 나옵니다." },
    { "title": "리시탄 도자기", "description": "푸른색 무늬의 접시와 찻잔은 실크로드 분위기를 담은 기념품입니다. 깨지지 않게 잘 싸 달라고 하세요." },
    { "title": "말린 과일·견과", "description": "바자르에서 파는 말린 살구, 건포도, 아몬드, 피스타치오는 맛이 좋고 저렴합니다. 진공 포장을 부탁하면 가져오기 편합니다." },
    { "title": "아틀라스 비단", "description": "물결무늬의 비단(아틀라스·아드라스) 원단과 스카프는 마르길란 지역의 전통 직물입니다." }
  ],
  "market": [
    { "title": "바자르", "description": "타슈켄트 초르수 바자르, 사마르칸트 시욥 바자르에서 과일, 견과, 빵, 향신료를 살 수 있습니다. 소매치기에 주의하세요." },
    { "title": "슈퍼마켓", "description": "코르진카(Korzinka), 마크로(Makro) 같은 슈퍼마켓 체인에서 물, 간식, 생활용품을 정가로 살 수 있습니다." },
    { "title": "약국", "description": "약국(Dorixona)에서 기본 상비약을 살 수 있지만 설명이 현지어라 평소 먹는 약은 한국에서 챙겨 가세요. 일부 진통제·수면제 성분은 반입이 제한되니 처방약은 영문 처방전을 함께 가져가세요." },
    { "title": "환전과 결제", "description": "미국 달러를 가져가 은행이나 공식 환전소에서 숨으로 바꾸는 것이 편합니다. 큰 호텔과 식당은 해외 카드를 받지만 시장과 택시는 현금을 씁니다. 길거리 환전은 불법이니 피하세요." }
  ],
  "essentials": [
    { "title": "전기 어댑터", "description": "우즈베키스탄은 C·F 타입 콘센트(220V, 50Hz)를 써서 한국 플러그를 그대로 쓸 수 있습니다." },
    { "title": "고속열차 예매", "description": "타슈켄트·사마르칸트·부하라는 고속열차(아프로시욥)로 이어집니다. 인기 시간대는 일찍 매진되니 철도청 공식 사이트(railway.uz)나 앱에서 여권 정보로 미리 예매하세요." },
    { "title": "택시 앱", "description": "얀덱스 고(Yandex Go) 같은 택시 앱을 쓰면 요금 흥정 없이 이동할 수 있습니다. 현지 유심이나 eSIM을 준비하면 편합니다." },
    { "title": "여행자 보험", "description": "의료비, 도난, 항공 지연을 보장하는 여행자 보험을 권합니다." },
    { "title": "여행경보 확인", "description": "출발 전 외교부 해외안전여행 누리집(0404.go.kr)에서 최신 여행경보와 안전 정보를 확인하세요." },
    { "title": "여행하기 좋은 시기", "description": "4월~5월, 9월~10월이 가장 좋습니다. 여름(6월~8월)은 낮 기온이 40도 가까이 올라 야외 관광은 아침과 저녁에 하는 것이 좋고, 겨울은 꽤 춥습니다." }
  ],
  "visa": [
    { "title": "무비자 입국 (30일)", "description": "한국인은 관광 목적으로 최대 30일간 비자 없이 입국할 수 있습니다. 여권은 입국일로부터 3개월 이상 남아 있어야 안전합니다. 외국인은 머무는 곳마다 체류 등록을 해야 하는데, 호텔에 묵으면 호텔이 대신 해 줍니다. 민박이나 지인 집에 묵으면 직접 등록해야 하니 숙소에 확인하세요. 입국 조건은 바뀔 수 있으니 출발 전 주한우즈베키스탄대사관 안내를 확인하세요." }
  ],
  "cities": [
    { "name": "Tashkent", "nameKo": "타슈켄트" },
    { "name": "Samarkand", "nameKo": "사마르칸트" },
    { "name": "Bukhara", "nameKo": "부하라" },
    { "name": "Khiva", "nameKo": "히바" }
  ],
  "phraseSet": "uzbek",
  "profile": {
    "capitalKo": "타슈켄트",
    "region": "Asia · Central Asia",
    "regionKo": "아시아 · 중앙아시아",
    "population": 37500000,
    "languagesKo": ["우즈베크어", "러시아어"],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
