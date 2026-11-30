// guam 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "guam",
  "countryCode": "gu",
  "isoNumeric": null,
  "center": { "lat": 13.44, "lng": 144.79 },
  "name": "괌",
  "nameEn": "Guam",
  "keywords": ["괌", "guam", "투몬", "tumon", "미국령 괌"],
  "flag": "🇬🇺",
  "languageCode": "en-US",
  "summary": "에메랄드빛 바다와 쇼핑을 가까이서 즐기는 미국령 휴양지 괌 여행 가이드.",
  "currency": { "code": "USD", "name": "미국 달러", "symbol": "$" },
  "manners": [
    { "title": "팁 문화", "description": "미국식 팁 문화가 있습니다. 식당에서는 보통 음식값의 10~15%를 팁으로 주는데, 계산서에 봉사료(service charge)가 이미 붙어 있으면 따로 주지 않아도 됩니다. 호텔 객실 청소나 짐을 들어 준 직원에게도 1~2달러 정도를 줍니다." },
    { "title": "차모로 문화 존중", "description": "괌의 원주민인 차모로족의 문화와 유적(라테 스톤 등)을 소중히 여깁니다. 유적 위에 올라가거나 돌을 가져가지 마세요." },
    { "title": "해변 안전", "description": "산호초 바깥쪽은 물살이 갑자기 세지는 곳이 있습니다. 안전요원이 있는 해변을 이용하고, 경고 깃발과 안내판을 꼭 확인하세요. 산호와 바다 생물은 만지지 않는 것이 예의이자 안전입니다." },
    { "title": "운전 예절", "description": "차는 오른쪽으로 다니고 제한속도가 낮은 편(시내 대부분 시속 35마일 이하)입니다. 스쿨버스가 정지 신호를 켜면 양방향 차량 모두 멈춰야 합니다." }
  ],
  "souvenirs": [
    { "title": "차모로 공예품", "description": "라테 스톤 모양 장식품, 코코넛·조개로 만든 공예품이 괌다운 기념품입니다. 차모로 빌리지 야시장이나 기념품 가게에서 살 수 있습니다." },
    { "title": "아웃렛 의류", "description": "괌 프리미어 아웃렛(GPO) 등에서 미국 브랜드 의류·신발을 할인된 가격에 살 수 있습니다." },
    { "title": "영양제·화장품", "description": "미국 브랜드 영양제와 화장품을 약국과 대형 마트에서 쉽게 찾을 수 있습니다. 면세 한도는 귀국 전에 확인하세요." },
    { "title": "괌 기념 소품", "description": "괌 로고가 들어간 티셔츠, 마그넷, 에코백은 부담 없는 선물로 좋습니다." }
  ],
  "market": [
    { "title": "ABC 스토어", "description": "투몬 호텔가 곳곳에 있는 편의점형 상점으로 음료, 간식, 선크림, 기념품을 한 번에 살 수 있습니다." },
    { "title": "대형 마트", "description": "현지 대형 마트에서는 물, 과일, 간식, 미국 과자를 호텔 근처보다 저렴하게 살 수 있습니다. 렌터카가 있으면 들르기 좋습니다." },
    { "title": "약국", "description": "진통제, 소화제, 멀미약 같은 일반의약품을 처방전 없이 살 수 있습니다. 평소 먹는 약은 한국에서 챙겨 가세요." },
    { "title": "판매세", "description": "괌에는 물건값에 따로 붙는 판매세가 없어 표시된 가격대로 계산하는 경우가 대부분입니다." }
  ],
  "essentials": [
    { "title": "전기 어댑터", "description": "괌은 미국과 같은 A·B 타입 콘센트(110V, 60Hz)를 씁니다. 11자 모양 플러그 어댑터가 필요하고, 220V 전용 기기는 변압기가 있어야 합니다." },
    { "title": "렌터카", "description": "대중교통이 많지 않아 렌터카나 쇼핑몰 셔틀버스를 주로 이용합니다. 렌터카를 빌릴 계획이면 국제운전면허증과 한국 운전면허증을 함께 챙기세요." },
    { "title": "자외선 차단", "description": "햇볕이 매우 강합니다. 선크림, 모자, 선글라스, 래시가드를 준비하세요." },
    { "title": "여행자 보험", "description": "미국령이라 병원비가 매우 비쌉니다. 의료비를 넉넉히 보장하는 여행자 보험을 꼭 들어 두세요." },
    { "title": "여행경보 확인", "description": "출발 전 외교부 해외안전여행 누리집(0404.go.kr)에서 최신 여행경보와 안전 정보를 확인하세요." },
    { "title": "여행하기 좋은 시기", "description": "건기인 12월~6월이 날씨가 가장 좋습니다. 7월~11월은 우기이자 태풍이 오는 시기라 일정에 여유를 두고 기상 예보를 확인하세요." },
    { "title": "전자세관신고서", "description": "괌에 도착하는 모든 승객(가족은 대표 1명)은 괌 전자세관신고서(Guam EDF)를 영어로 작성해야 합니다. 도착 72시간 전부터 온라인으로 작성할 수 있습니다.", "sources": [{ "url": "https://www.visitguam.com/planning/guam-electronic-declaration-form", "checked": "2026-11-30" }] }
  ],
  "visa": [
    { "title": "비자 없이 45일", "description": "한국인은 괌·북마리아나 제도 비자면제 프로그램으로 관광 목적이면 비자 없이 최대 45일까지 머물 수 있습니다. 2024년 11월부터는 이 제도로 입국하려면 출발 전에 공식 사이트(g-cnmi-eta.cbp.dhs.gov)에서 전자여행허가(G-CNMI ETA)를 받아야 합니다. 수수료는 없고, 출발 일주일쯤 전에 신청해 두면 안전합니다. 유료 대행 사이트에 주의하세요. 유효한 미국 ESTA가 있으면 ESTA로 입국해도 됩니다(최대 90일). 45일보다 오래 머물거나 미국 본토를 함께 들르면 ESTA나 비자가 필요합니다. 여권은 체류 기간 이상 유효해야 하고 돌아가는 항공권이 있어야 합니다. 입국 조건은 바뀔 수 있으니 출발 전 항공사와 주한미국대사관 안내를 확인하세요.", "sources": [{ "url": "https://www.govinfo.gov/content/pkg/FR-2026-10-27/html/2026-21880.htm", "checked": "2026-11-30" }] }
  ],
  "cities": [
    { "name": "Tumon", "nameKo": "투몬" },
    { "name": "Hagatna", "nameKo": "하갓냐" },
    { "name": "Tamuning", "nameKo": "타무닝" }
  ],
  "phraseSet": "english",
  "profile": {
    "capitalKo": "하갓냐",
    "region": "Oceania · Micronesia",
    "regionKo": "오세아니아 · 미크로네시아",
    "population": 154000,
    "languagesKo": ["영어", "차모로어"],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
