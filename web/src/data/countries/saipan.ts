// saipan 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "saipan",
  "countryCode": "mp",
  "isoNumeric": null,
  "center": { "lat": 15.19, "lng": 145.75 },
  "name": "사이판",
  "nameEn": "Saipan",
  "keywords": ["사이판", "saipan", "북마리아나 제도", "northern mariana islands", "가라판", "garapan", "마나가하", "티니안"],
  "flag": "🇲🇵",
  "languageCode": "en-US",
  "summary": "맑은 바다와 산호섬, 가족 리조트가 가까운 미국령 휴양지 사이판 여행 가이드.",
  "currency": { "code": "USD", "name": "미국 달러", "symbol": "$" },
  "manners": [
    { "title": "팁 문화", "description": "미국식 팁 문화가 있습니다. 식당에서는 음식값의 10~15%를 팁으로 주는데, 계산서에 봉사료가 이미 붙어 있으면 따로 주지 않아도 됩니다." },
    { "title": "전쟁 유적 예절", "description": "사이판은 태평양 전쟁의 격전지라 만세 절벽, 자살 절벽, 위령비 같은 추모 장소가 많습니다. 조용히 둘러보고 위령비 위에 올라가지 마세요." },
    { "title": "바다 안전", "description": "산호초 바깥쪽과 그로토 같은 곳은 물살이 갑자기 세집니다. 안전요원이 있는 해변을 이용하고 경고 깃발을 확인하세요. 산호와 바다 생물은 만지지 마세요." },
    { "title": "운전 예절", "description": "차는 오른쪽으로 다니고 제한속도가 낮습니다. 스쿨버스가 정지 신호를 켜면 양방향 차량 모두 멈춰야 합니다." }
  ],
  "souvenirs": [
    { "title": "차모로·캐롤리니안 공예품", "description": "라테 스톤 장식, 조개·코코넛 공예품이 사이판다운 기념품입니다." },
    { "title": "코코넛 제품", "description": "코코넛 오일, 비누, 과자처럼 섬에서 만든 코코넛 제품이 가벼운 선물로 좋습니다." },
    { "title": "영양제·화장품", "description": "미국 브랜드 영양제와 화장품을 마트와 약국에서 살 수 있습니다. 면세 한도는 귀국 전에 확인하세요." },
    { "title": "사이판 기념 소품", "description": "사이판 로고 티셔츠, 마그넷, 에코백은 부담 없는 선물입니다. 가라판 거리의 기념품 가게에 모여 있습니다." }
  ],
  "market": [
    { "title": "ABC 스토어", "description": "가라판 호텔가에 있는 편의점형 상점으로 음료, 간식, 선크림, 기념품을 한 번에 살 수 있습니다." },
    { "title": "대형 마트", "description": "현지 마트에서 물, 과일, 간식을 호텔 근처보다 저렴하게 살 수 있습니다. 렌터카가 있으면 들르기 좋습니다." },
    { "title": "약국", "description": "진통제, 소화제, 멀미약 같은 일반의약품을 처방전 없이 살 수 있습니다. 평소 먹는 약은 한국에서 챙겨 가세요." },
    { "title": "카드와 현금", "description": "호텔과 큰 식당은 카드를 받지만 작은 가게, 투어 팁, 마나가하섬 입도세 등에 쓸 달러 현금을 조금 준비하세요." }
  ],
  "essentials": [
    { "title": "전기 어댑터", "description": "사이판은 미국과 같은 A·B 타입 콘센트(110V, 60Hz)를 씁니다. 11자 모양 플러그 어댑터가 필요하고, 220V 전용 기기는 변압기가 있어야 합니다." },
    { "title": "렌터카", "description": "대중교통이 거의 없어 렌터카, 택시, 호텔 셔틀을 이용합니다. 렌터카를 빌릴 계획이면 국제운전면허증과 한국 운전면허증을 함께 챙기세요." },
    { "title": "자외선 차단", "description": "햇볕이 매우 강합니다. 선크림, 모자, 선글라스, 래시가드를 준비하세요." },
    { "title": "여행자 보험", "description": "미국령이라 병원비가 매우 비쌉니다. 의료비를 넉넉히 보장하는 여행자 보험을 꼭 들어 두세요." },
    { "title": "여행경보 확인", "description": "출발 전 외교부 해외안전여행 누리집(0404.go.kr)에서 최신 여행경보와 안전 정보를 확인하세요." },
    { "title": "여행하기 좋은 시기", "description": "건기인 12월~6월이 날씨가 가장 좋습니다. 7월~11월은 우기이자 태풍이 오는 시기라 일정에 여유를 두고 기상 예보를 확인하세요." }
  ],
  "visa": [
    { "title": "비자 없이 45일", "description": "한국인은 괌·북마리아나 제도 비자면제 프로그램으로 관광 목적이면 비자 없이 최대 45일까지 머물 수 있습니다. 2024년 11월부터는 이 제도로 입국하려면 출발 전에 공식 사이트(g-cnmi-eta.cbp.dhs.gov)에서 전자여행허가(G-CNMI ETA)를 받아야 합니다. 수수료는 없고, 출발 일주일쯤 전에 신청해 두면 안전합니다. 유료 대행 사이트에 주의하세요. 유효한 미국 ESTA가 있으면 ESTA로 입국해도 됩니다(최대 90일). 여권은 체류 기간 이상 유효해야 하고 돌아가는 항공권이 있어야 합니다. 입국 조건은 바뀔 수 있으니 출발 전 항공사와 주한미국대사관 안내를 확인하세요.", "sources": [{ "url": "https://www.govinfo.gov/content/pkg/FR-2026-10-27/html/2026-21880.htm", "checked": "2026-11-30" }] }
  ],
  "cities": [
    { "name": "Garapan", "nameKo": "가라판" },
    { "name": "Susupe", "nameKo": "수수페" },
    { "name": "San Jose", "nameKo": "티니안" }
  ],
  "phraseSet": "english",
  "profile": {
    "capitalKo": "사이판",
    "region": "Oceania · Micronesia",
    "regionKo": "오세아니아 · 미크로네시아",
    "population": 47000,
    "languagesKo": ["영어", "차모로어", "캐롤리니안어"],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
