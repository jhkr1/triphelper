// new-zealand 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "new-zealand",
  "countryCode": "nz",
  "isoNumeric": 554,
  "center": {
    "lat": -41.5,
    "lng": 172.5
  },
  "name": "뉴질랜드",
  "nameEn": "New Zealand",
  "keywords": [
    "뉴질랜드",
    "new zealand",
    "newzealand",
    "nz",
    "오클랜드",
    "auckland",
    "퀸스타운",
    "queenstown",
    "웰링턴",
    "wellington"
  ],
  "flag": "🇳🇿",
  "languageCode": "en-NZ",
  "summary": "피오르와 빙하, 마오리 문화가 있는 뉴질랜드를 여행하기 전에 알아 둘 핵심 정보.",
  "currency": {
    "code": "NZD",
    "name": "뉴질랜드 달러",
    "symbol": "NZ$"
  },
  "manners": [
    {
      "title": "엄격한 검역",
      "description": "뉴질랜드는 동식물 검역이 매우 엄격합니다. 과일, 꿀, 육류 등 음식과 흙 묻은 등산화·캠핑 장비는 입국 신고서(NZ Traveller Declaration, 앱·누리집에서 무료로 출발 24시간 전부터 작성)에 반드시 신고하세요. 신고하지 않으면 현장에서 벌금(NZ$400)을 낼 수 있습니다.",
      "sources": [
        { "url": "https://www.mpi.govt.nz/travel-and-recreation/arriving-in-new-zealand/items-to-declare/failing-to-declare", "checked": "2026-11-30" },
        { "url": "https://www.travellerdeclaration.govt.nz/", "checked": "2026-11-30" }
      ]
    },
    {
      "title": "마오리 문화 존중",
      "description": "\"키아 오라(Kia ora)\"는 마오리어 인사로 널리 쓰입니다. 마라에(마오리 집회 장소)를 방문할 때는 안내에 따라 신발을 벗고, 앉아 있는 사람의 머리를 만지지 않습니다."
    },
    {
      "title": "팁 문화",
      "description": "팁은 필수가 아닙니다. 가격에 서비스가 포함되어 있으며, 특별히 좋은 서비스를 받았을 때만 10% 정도 남기기도 합니다."
    },
    {
      "title": "자연 보호",
      "description": "국립공원과 트레킹 코스에서는 쓰레기를 모두 되가져가고, 정해진 길로만 다닙니다. 야생 동물에게 먹이를 주지 마세요."
    },
    {
      "title": "운전 예절",
      "description": "뉴질랜드는 좌측통행입니다. 시골길에는 한 차선 다리(One Lane Bridge)가 많으니 표지판의 양보 방향을 확인하고, 느리게 달릴 때는 갓길로 비켜 뒤차를 보내 주세요."
    }
  ],
  "souvenirs": [
    {
      "title": "마누카 꿀",
      "description": "뉴질랜드를 대표하는 기념품입니다. UMF나 MGO 숫자가 높을수록 등급이 높고 비쌉니다. 공항 면세점보다 마트가 저렴한 경우가 많습니다."
    },
    {
      "title": "양모 제품",
      "description": "메리노 울 의류와 포섬 울을 섞은 장갑·목도리가 가볍고 따뜻해 인기입니다."
    },
    {
      "title": "그린스톤 펜던트",
      "description": "마오리어로 포우나무라 부르는 비취 펜던트는 행운과 보호의 의미가 있어 선물로 많이 삽니다."
    },
    {
      "title": "와인",
      "description": "말버러 지역의 소비뇽 블랑, 센트럴 오타고의 피노 누아가 유명합니다. 한국 입국 시 주류 면세 한도를 확인하세요."
    },
    {
      "title": "키위 소품",
      "description": "뉴질랜드 상징인 키위새 인형, 열쇠고리, 티타월 등 가벼운 기념품이 많습니다."
    }
  ],
  "market": [
    {
      "title": "대형 마트",
      "description": "가장 저렴한 팩앤세이브(PAK'nSAVE), 매장이 많은 울워스(Woolworths), 품질 좋은 뉴월드(New World)가 대표적인 마트입니다."
    },
    {
      "title": "초콜릿",
      "description": "휘태커스(Whittaker's) 초콜릿은 현지인이 가장 즐겨 먹는 브랜드로, 다양한 맛을 저렴하게 살 수 있습니다."
    },
    {
      "title": "마트 추천템",
      "description": "픽스(Pic's) 땅콩버터, 파인애플 럼프스 젤리, 레몬 탄산음료 L&P 등이 뉴질랜드에서만 맛볼 수 있는 간식입니다."
    },
    {
      "title": "약국 추천템",
      "description": "약국(Chemist)에서 파는 프로폴리스, 라놀린 크림, 비타민 등 건강·보습 제품이 인기입니다."
    },
    {
      "title": "파머스 마켓",
      "description": "주말마다 열리는 지역 파머스 마켓에서 치즈, 과일, 꿀 같은 현지 먹거리를 맛볼 수 있습니다."
    }
  ],
  "essentials": [
    {
      "title": "NZeTA 신청",
      "description": "무비자로 가더라도 출발 전에 전자여행허가(NZeTA)를 앱이나 이민국 누리집에서 신청하고, 관광세(IVL) NZ$100을 함께 내야 합니다. NZeTA 수수료는 앱 NZ$17, 누리집 NZ$23입니다. 승인까지 최대 72시간이 걸릴 수 있으니 미리 신청하세요.",
      "sources": [
        { "url": "https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/fees-processing-times-and-refunds/paying-the-international-visitor-levy/", "checked": "2026-11-30" },
        { "url": "https://www.customs.govt.nz/media/elbktvir/schedule-of-fees.pdf", "checked": "2026-11-30" }
      ]
    },
    {
      "title": "전기 어댑터",
      "description": "뉴질랜드는 콘센트 타입 I(230V, 50Hz)를 사용합니다. 한국 플러그는 맞지 않으니 멀티 어댑터를 챙기세요."
    },
    {
      "title": "자외선 차단",
      "description": "오존층이 얇아 햇볕이 매우 강합니다. 흐린 날에도 선크림, 선글라스, 모자를 챙기세요."
    },
    {
      "title": "렌터카와 운전면허",
      "description": "렌터카로 여행하는 사람이 많습니다. 한국 운전면허증 원본과 함께 국제운전면허증이나 뉴질랜드 교통국(NZTA)이 인정하는 영문 번역본을 반드시 지참해야 합니다."
    },
    {
      "title": "인터넷 연결",
      "description": "One NZ, Spark, 2degrees가 주요 통신사입니다. 산간·국립공원에서는 신호가 잡히지 않는 곳이 많으니 오프라인 지도를 받아 두세요."
    },
    {
      "title": "교통",
      "description": "도시 간 이동은 렌터카나 국내선이 편합니다. 오클랜드 대중교통은 AT HOP 카드나 비접촉 신용카드로 탈 수 있습니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "남반구라 계절이 한국과 반대입니다. 12~2월 여름이 트레킹과 관광에 좋고, 6~8월 겨울에는 퀸스타운 등에서 스키를 탈 수 있습니다. 하루에도 날씨가 자주 바뀌니 겹쳐 입을 옷을 챙기세요."
    }
  ],
  "visa": [
    {
      "title": "무비자 입국 (NZeTA 필요)",
      "description": "한국 여권 소지자는 관광 목적으로 최대 90일까지 무비자로 머물 수 있지만, 출발 전에 NZeTA(전자여행허가)를 받아야 합니다. 여권은 출국 예정일로부터 3개월 이상 남아 있어야 하며, 돌아가는 항공권이 필요합니다."
    }
  ],
  "cities": [
    {
      "name": "Auckland",
      "nameKo": "오클랜드"
    },
    {
      "name": "Wellington",
      "nameKo": "웰링턴"
    },
    {
      "name": "Queenstown",
      "nameKo": "퀸스타운"
    }
  ],
  "phraseSet": "english",
  "profile": {
    "capitalKo": "웰링턴",
    "region": "Oceania · Australia and New Zealand",
    "regionKo": "오세아니아 · 호주/뉴질랜드",
    "population": 5300000,
    "languagesKo": [
      "영어",
      "마오리어",
      "뉴질랜드 수어"
    ],
    "drivingSide": "left"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
