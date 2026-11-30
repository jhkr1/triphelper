// laos 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "laos",
  "countryCode": "la",
  "isoNumeric": 418,
  "center": { "lat": 19.89, "lng": 102.14 },
  "name": "라오스",
  "nameEn": "Laos",
  "keywords": ["라오스", "laos", "루앙프라방", "luang prabang", "방비엥", "vang vieng", "비엔티안", "vientiane"],
  "flag": "🇱🇦",
  "languageCode": "lo-LA",
  "summary": "느린 메콩강과 사원의 아침, 방비엥의 자연을 즐기는 라오스 여행 가이드.",
  "currency": { "code": "LAK", "name": "라오스 낍", "symbol": "₭" },
  "manners": [
    { "title": "탁밧(새벽 탁발) 예절", "description": "루앙프라방의 새벽 탁발 행렬은 신앙 의식입니다. 멀리서 조용히 보고, 플래시를 터뜨리거나 승려 앞을 가로막지 마세요. 공양에 참여할 때는 무릎을 꿇거나 앉아서 하고, 어깨와 무릎을 가리는 옷을 입습니다." },
    { "title": "사원 예절", "description": "사원에 들어갈 때는 신발과 모자를 벗고 어깨와 무릎을 가립니다. 여성은 승려의 몸에 닿거나 물건을 직접 건네지 않는 것이 예의입니다." },
    { "title": "머리와 발", "description": "머리는 신성하게 여겨 다른 사람, 특히 아이의 머리를 쓰다듬지 않습니다. 발로 사람이나 불상을 가리키지 마세요." },
    { "title": "인사", "description": "두 손을 가슴 앞에 모으고 '싸바이디'라고 인사합니다. 화를 내거나 큰 소리를 내는 것은 무례하게 여깁니다." }
  ],
  "souvenirs": [
    { "title": "라오 커피", "description": "남부 볼라벤 고원에서 나는 라오스 커피가 선물로 인기입니다. 원두와 분쇄 커피 모두 팝니다." },
    { "title": "실크·직물", "description": "손으로 짠 라오스 실크 스카프와 전통 치마(신)는 품질 좋은 기념품입니다. 루앙프라방 야시장과 공방에서 살 수 있습니다." },
    { "title": "몽족 자수 공예", "description": "산악 소수민족인 몽족이 만든 자수 파우치와 가방은 색감이 화려해 선물로 좋습니다." },
    { "title": "말린 과일·과자", "description": "말린 망고, 바나나 칩 같은 가벼운 간식이 부담 없는 선물입니다." }
  ],
  "market": [
    { "title": "야시장", "description": "루앙프라방과 비엔티안의 야시장에서 공예품, 직물, 간식을 구경하고 흥정하며 살 수 있습니다." },
    { "title": "편의점·마트", "description": "비엔티안과 관광지에는 편의점과 소형 마트가 있어 물, 간식, 세면도구를 쉽게 살 수 있습니다." },
    { "title": "약국", "description": "도시 약국에서 기본 상비약을 살 수 있지만 지방에서는 구하기 어렵습니다. 지사제, 해열제, 모기 기피제는 한국에서 챙겨 가세요." },
    { "title": "현금 준비", "description": "카드를 받지 않는 곳이 많아 현금(낍)이 필요합니다. 큰 도시에는 ATM이 있지만 지방에서는 찾기 어려우니 미리 넉넉히 뽑아 두세요." }
  ],
  "essentials": [
    { "title": "전기 어댑터", "description": "라오스는 230V, 50Hz이며 A·B·C·E·F 타입 콘센트가 섞여 있습니다. 한국 플러그가 들어가는 곳이 많지만 멀티 어댑터를 챙기면 안심입니다." },
    { "title": "라오스-중국 철도", "description": "비엔티안·방비엥·루앙프라방은 고속 열차로 이어져 이동이 편해졌습니다. 표는 여권 정보로 사며 성수기에는 일찍 매진되니 미리 예매하세요." },
    { "title": "모기·위생", "description": "모기 기피제와 긴 옷을 준비하고, 물은 생수를 사서 드세요." },
    { "title": "여행자 보험", "description": "의료 시설이 부족해 큰 병원은 태국 등 이웃 나라로 이송하기도 합니다. 응급 이송까지 보장하는 여행자 보험을 권합니다." },
    { "title": "여행경보 확인", "description": "북부 보께오주의 골든트라이앵글 경제특구는 외교부가 여행금지 지역으로 지정한 적이 있는 곳입니다. 출발 전 외교부 해외안전여행 누리집(0404.go.kr)에서 최신 여행경보를 꼭 확인하세요." },
    { "title": "여행하기 좋은 시기", "description": "건기인 11월~2월이 선선하고 비가 적어 가장 여행하기 좋습니다. 3월~5월은 매우 덥고, 6월~10월은 우기입니다." }
  ],
  "visa": [
    { "title": "무비자 입국", "description": "한국인은 관광 목적으로 최대 30일간 비자 없이 입국할 수 있습니다. 여권은 입국일 기준 6개월 이상 남아 있어야 합니다. 30일보다 오래 머물려면 비자가 필요하니 출발 전 주한 라오스 대사관이나 항공사 안내를 확인하세요." },
    { "title": "입국 심사 강화", "description": "2026년 4월부터 라오스는 모든 국경 검문소에서 외국인 입국 심사를 강화했습니다. 무비자 관광객도 숙소 예약 확인서, 여행 일정표, 왕복(또는 라오스 출국) 항공권을 준비해야 하며, 소명이 부족하면 입국이나 출발 공항에서의 탑승권 발급이 거부될 수 있습니다. 카드를 받지 않는 곳이 많으니 현금을 넉넉히 준비하고, 출발 전 주라오스 대한민국 대사관 공지를 확인하세요.", "sources": [{ "url": "https://www.mofa.go.kr/la-ko/brd/m_27006/view.do?seq=1337712", "checked": "2026-11-30" }] }
  ],
  "cities": [
    { "name": "Luang Prabang", "nameKo": "루앙프라방" },
    { "name": "Vientiane", "nameKo": "비엔티안" },
    { "name": "Vang Vieng", "nameKo": "방비엥" },
    { "name": "Pakse", "nameKo": "팍세" }
  ],
  "phraseSet": "lao",
  "profile": {
    "capitalKo": "비엔티안",
    "region": "Asia · South-Eastern Asia",
    "regionKo": "아시아 · 동남아시아",
    "population": 7700000,
    "languagesKo": ["라오어"],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
