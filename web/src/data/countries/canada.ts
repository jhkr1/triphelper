// canada 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "canada",
  "countryCode": "ca",
  "isoNumeric": 124,
  "center": {
    "lat": 57,
    "lng": -100
  },
  "name": "캐나다",
  "nameEn": "Canada",
  "keywords": [
    "캐나다",
    "canada",
    "toronto",
    "vancouver",
    "montreal"
  ],
  "flag": "🇨🇦",
  "languageCode": "en-CA",
  "summary": "다채로운 자연과 다문화가 공존하는 캐나다 여행 준비 가이드.",
  "currency": {
    "code": "CAD",
    "name": "캐나다 달러",
    "symbol": "$"
  },
  "manners": [
    {
      "title": "팁 문화",
      "description": "캐나다에서는 레스토랑에서 15~20%의 팁이 일반적입니다. 계산서에 팁이 포함되어 있는지 확인하고, 포함되지 않았다면 적절한 팁을 남기는 것이 좋습니다. 택시는 요금의 10~15%를 팁으로 주는 경우가 있으며, 호텔 벨보이에게는 가방당 CA$1~2, 하우스키핑에는 하루 CA$2~5 정도가 일반적입니다."
    },
    {
      "title": "줄 서기 문화",
      "description": "줄 서기 문화가 강하니 항상 차례를 지키고 양보하시기 바랍니다. 캐나다인들은 줄 서기를 매우 중요하게 생각합니다."
    },
    {
      "title": "공공장소 예의",
      "description": "공공장소에서 큰 소리로 통화하거나 소리지르는 것을 삼가세요. 조용한 대화를 선호합니다."
    },
    {
      "title": "환경 보호",
      "description": "캐나다는 환경 보호에 민감하므로 쓰레기 분리수거를 철저히 하시기 바랍니다. 특히 밴쿠버 등 서부 지역에서는 더욱 엄격합니다."
    },
    {
      "title": "야간 안전",
      "description": "야간에는 인적 드문 골목을 피하고, 대중교통이나 라이드셰어(Uber, Lyft 등)를 이용하는 것이 안전합니다."
    },
    {
      "title": "화장실 이용",
      "description": "캐나다의 공중화장실은 대부분 무료이며, 쇼핑몰, 공원, 대중교통역 등에서 쉽게 찾을 수 있습니다. 휴지는 변기에 버리면 되지만, 물티슈와 생리용품은 휴지통에 버려야 합니다."
    }
  ],
  "souvenirs": [
    {
      "title": "메이플 시럽",
      "description": "캐나다의 대표적인 기념품인 메이플 시럽이 인기입니다. 다양한 등급과 용량으로 구매할 수 있습니다."
    },
    {
      "title": "아이스 와인",
      "description": "온타리오와 브리티시컬럼비아에서 생산되는 아이스 와인이 인기입니다. 캐나다의 특산품입니다."
    },
    {
      "title": "전통 공예품",
      "description": "원주민 공예품, 이누이트 조각품 등이 좋은 선물이 됩니다. 캐나다의 독특한 문화를 만나볼 수 있습니다."
    },
    {
      "title": "캐나다산 꿀",
      "description": "캐나다산 꿀과 꿀 제품들이 인기입니다. 특히 클로버 꿀이 유명합니다."
    },
    {
      "title": "면세점 상품",
      "description": "캐나다산 위스키, 메이플 시럽 세트 등이 면세점에서 인기입니다. 공항 면세점에서 구매할 수 있습니다."
    }
  ],
  "market": [
    {
      "title": "마트 추천템",
      "description": "Loblaws, Metro 마트의 메이플 시럽, 메이플 쿠키, 연어 통조림 등이 인기입니다. 치즈 같은 유제품과 육포·소시지 등 육가공품은 현지에서 즐기시고, 한국으로는 가져올 수 없으니 주의하시기 바랍니다."
    },
    {
      "title": "약국 상비약",
      "description": "Tylenol, Advil 진통제, Buckley's 감기약 등이 약국에서 인기입니다. 처방전 없이 구매 가능한 일반의약품입니다."
    },
    {
      "title": "현지 브랜드",
      "description": "Tim Hortons 커피, 캐나다산 초콜릿 등이 인기입니다. 캐나다의 대표적인 브랜드를 만나볼 수 있습니다."
    },
    {
      "title": "건강식품",
      "description": "캐나다산 베리류, 견과류 등이 좋은 선물이 됩니다. 캐나다의 다양한 건강식품을 구매할 수 있습니다."
    },
    {
      "title": "편의점 상품",
      "description": "편의점 커피, 에너지 음료, 여행 간식 등이 인기입니다. 24시간 운영되는 편의점이 많습니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "캐나다는 콘센트 타입 A/B (120V, 60Hz)를 사용합니다. 미국과 동일한 플러그를 사용하며, 대부분의 현대 전자제품이 110V~240V를 지원하므로 전압 변환기는 필요 없을 수 있습니다. 여행 전 기기의 전압 지원 범위를 확인하시기 바랍니다."
    },
    {
      "title": "입국 서류",
      "description": "한국 국적자는 캐나다 입국 시 전자여행허가(eTA)를 반드시 신청해야 합니다. 공식 수수료는 약 CA$7이며, 캐나다 정부 공식 웹사이트에서 신청할 수 있습니다."
    },
    {
      "title": "인터넷 연결",
      "description": "Rogers, Bell, Telus eSIM/유심을 사전 준비하는 것이 좋습니다. 공항에서도 구매 가능하지만 온라인으로 미리 구매하면 더 저렴합니다."
    },
    {
      "title": "미국/캐나다/멕시코 eSIM",
      "link": "https://link.coupang.com/a/c5Skau",
      "iframe": "<iframe src=\"https://coupa.ng/ckJrHa\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "교통카드",
      "description": "토론토에서는 Presto 카드를, 밴쿠버에서는 Compass 카드를 쓸 수 있습니다. 두 도시 모두 비접촉 신용카드나 휴대폰 간편결제를 단말기에 대기만 해도 성인 요금으로 탈 수 있어, 단기 여행이라면 따로 카드를 사지 않아도 됩니다."
    },
    {
      "title": "여행자 보험",
      "description": "의료, 도난, 여행 지연 커버를 확인하는 여행자 보험 가입을 권장합니다. 캐나다는 의료비가 비싸므로 보험 가입이 필수입니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "캐나다는 여름(6~8월)과 가을(9~10월)이 가장 여행하기 좋은 시기입니다. 여름에는 날씨가 따뜻하고 야외 활동에 최적이며, 가을에는 단풍이 아름답습니다. 봄(4~5월)은 눈이 녹고 꽃이 피는 시기이며, 겨울(12~2월)은 매우 춥지만 스키를 즐기기에 좋습니다."
    }
  ],
  "visa": [
    {
      "title": "eTA 신청 필요",
      "description": "한국인은 캐나다 입국 시 eTA(전자여행허가) 신청이 필요합니다. 관광 목적으로 6개월간 체류 가능하며, 온라인으로 신청할 수 있습니다. 수수료는 약 CA$7이며, 승인까지 보통 몇 분에서 몇 시간 소요됩니다.",
      "sources": [
        { "url": "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/apply.html", "checked": "2026-11-30" }
      ]
    }
  ],
  "cities": [
    {
      "name": "Toronto",
      "nameKo": "토론토"
    },
    {
      "name": "Vancouver",
      "nameKo": "밴쿠버"
    },
    {
      "name": "Montreal",
      "nameKo": "몬트리올"
    }
  ],
  "phraseSet": "english",
  "profile": {
    "capitalKo": "오타와",
    "region": "Americas · North America",
    "regionKo": "아메리카 · 북아메리카",
    "population": 40000000,
    "languagesKo": [
      "영어",
      "프랑스어"
    ],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
