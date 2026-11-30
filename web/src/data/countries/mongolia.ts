// mongolia 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "mongolia",
  "countryCode": "mn",
  "isoNumeric": 496,
  "center": { "lat": 47.92, "lng": 106.92 },
  "name": "몽골",
  "nameEn": "Mongolia",
  "keywords": ["몽골", "mongolia", "울란바토르", "ulaanbaatar", "테를지", "고비"],
  "flag": "🇲🇳",
  "languageCode": "mn-MN",
  "summary": "끝없는 초원과 게르, 별이 쏟아지는 밤하늘을 만나는 몽골 여행 가이드.",
  "currency": { "code": "MNT", "name": "몽골 투그릭", "symbol": "₮" },
  "manners": [
    { "title": "게르 예절", "description": "게르에 들어갈 때 문턱을 밟지 말고, 안에서는 시계 방향으로 움직입니다. 가운데 기둥에 기대거나 그 사이를 지나가지 않는 것이 예의입니다." },
    { "title": "음식 받기", "description": "차나 음식을 권하면 오른손이나 두 손으로 받고, 조금이라도 맛보는 것이 좋습니다. 거절할 때도 살짝 입에 대는 시늉을 하면 예의 바르게 여깁니다." },
    { "title": "어워(돌무더기)", "description": "길가의 어워(오보)는 신성한 곳입니다. 지나갈 때는 시계 방향으로 세 바퀴 돌며 돌을 하나 올리는 풍습이 있고, 돌이나 장식을 가져가면 안 됩니다." },
    { "title": "사진 촬영", "description": "유목민 가족이나 승려를 찍을 때는 먼저 허락을 구하세요. 사원 안은 촬영 요금을 따로 받거나 촬영을 금지하는 곳이 있습니다." }
  ],
  "souvenirs": [
    { "title": "캐시미어", "description": "몽골은 캐시미어 산지로 유명합니다. 울란바토르의 브랜드 매장에서 스웨터, 머플러, 양말을 품질 좋게 살 수 있습니다." },
    { "title": "몽골 보드카", "description": "몽골 보드카는 선물로 인기가 많습니다. 주류는 면세 한도(1인 2병, 합계 2L·400달러 이하)를 넘지 않게 사세요." },
    { "title": "펠트 공예품", "description": "양털 펠트로 만든 게르 모형, 실내화, 인형은 가볍고 몽골다운 기념품입니다." },
    { "title": "마두금 기념품", "description": "말머리 장식이 달린 전통 현악기 마두금의 작은 모형이 기념품으로 많이 팔립니다." }
  ],
  "market": [
    { "title": "국영 백화점", "description": "울란바토르 시내의 국영 백화점(State Department Store) 위층에 기념품·캐시미어 매장이 모여 있어 한 번에 둘러보기 좋습니다." },
    { "title": "한국 편의점·마트", "description": "울란바토르에는 한국 편의점과 대형 마트가 많아 익숙한 간식과 생필품을 쉽게 살 수 있습니다." },
    { "title": "약국", "description": "시내 약국에서 기본 상비약을 살 수 있지만 시외로 나가면 구하기 어렵습니다. 멀미약, 지사제, 진통제는 한국에서 챙겨 가세요." },
    { "title": "현금과 카드", "description": "울란바토르에서는 카드 결제가 잘 되지만 게르 캠프나 시골 상점은 현금만 받는 곳이 많습니다. 시외로 나가기 전에 투그릭 현금을 준비하세요." }
  ],
  "essentials": [
    { "title": "전기 어댑터", "description": "몽골은 C·E 타입 콘센트(230V, 50Hz)를 씁니다. 한국 플러그가 대부분 그대로 들어갑니다. 게르 캠프는 전기 사용 시간이 정해져 있는 곳이 있어 보조배터리를 챙기세요." },
    { "title": "옷차림", "description": "여름에도 일교차가 매우 커서 밤에는 쌀쌀합니다. 바람막이와 얇은 패딩, 긴바지를 준비하세요. 초원에서는 햇볕이 강해 선크림과 모자가 필요합니다." },
    { "title": "이동 시간", "description": "도시 사이 거리가 멀고 비포장길이 많아 생각보다 이동이 오래 걸립니다. 시외 일정은 기사가 딸린 투어 차량을 이용하는 것이 일반적입니다." },
    { "title": "여행자 보험", "description": "시외에서는 병원이 멀고 의료 시설이 부족합니다. 응급 이송까지 보장하는 여행자 보험을 권합니다." },
    { "title": "여행경보 확인", "description": "출발 전 외교부 해외안전여행 누리집(0404.go.kr)에서 최신 여행경보와 안전 정보를 확인하세요." },
    { "title": "여행하기 좋은 시기", "description": "6월~8월이 가장 여행하기 좋습니다. 7월 중순에는 전통 축제 나담이 열려 붐비니 숙소를 일찍 예약하세요. 겨울은 영하 30도 아래로 내려가는 날이 많습니다." }
  ],
  "visa": [
    { "title": "무비자 입국 (한시 시행)", "description": "한국인은 관광 목적으로 최대 90일간 비자 없이 입국할 수 있습니다. 다만 이 비자 면제는 한시 조치로 2026년 12월 31일까지로 안내되어 있어, 그 뒤 여행이라면 연장 여부를 주몽골 대한민국 대사관이나 항공사에서 꼭 확인하세요. 여권은 입국일 기준 6개월 이상 남아 있어야 합니다.", "sources": [{ "url": "https://mn.mofa.go.kr/mn-ko/brd/m_373/view.do?seq=1339476", "checked": "2026-11-30" }] }
  ],
  "cities": [
    { "name": "Ulaanbaatar", "nameKo": "울란바토르" },
    { "name": "Kharkhorin", "nameKo": "하르허린" },
    { "name": "Dalanzadgad", "nameKo": "달란자드가드" }
  ],
  "phraseSet": "mongolian",
  "profile": {
    "capitalKo": "울란바토르",
    "region": "Asia · Eastern Asia",
    "regionKo": "아시아 · 동아시아",
    "population": 3500000,
    "languagesKo": ["몽골어"],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
