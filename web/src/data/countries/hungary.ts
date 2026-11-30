// hungary 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "hungary",
  "countryCode": "hu",
  "isoNumeric": 348,
  "center": {
    "lat": 47.2,
    "lng": 19.5
  },
  "name": "헝가리",
  "nameEn": "Hungary",
  "keywords": [
    "헝가리",
    "hungary",
    "budapest",
    "부다페스트"
  ],
  "flag": "🇭🇺",
  "languageCode": "hu-HU",
  "summary": "다뉴브 강과 역사가 흐르는 헝가리 여행 준비 가이드.",
  "currency": {
    "code": "HUF",
    "name": "포린트",
    "symbol": "Ft"
  },
  "manners": [
    {
      "title": "팁 문화",
      "description": "헝가리에서는 레스토랑에서 10% 정도의 팁이 일반적입니다. 계산서에 서비스 요금이 포함되어 있는지 확인하고, 포함되지 않았다면 팁을 남기는 것이 좋습니다. 택시는 요금 반올림 정도로 팁을 주는 경우가 있으며, 호텔 벨보이에게는 가방당 500~1000 포린트, 하우스키핑에는 하루 500~1000 포린트 정도가 일반적입니다."
    },
    {
      "title": "인사 예절",
      "description": "인사 시 악수하며 눈을 맞추는 것이 좋습니다. 헝가리어로 'Jó napot'(안녕하세요)라고 인사하는 것이 예의입니다."
    },
    {
      "title": "대중교통 이용",
      "description": "대중교통 탑승 전에 티켓을 개찰기에 꼭 찍어야 합니다. 찍지 않으면 무임승차로 간주되어 높은 벌금이 부과될 수 있습니다."
    },
    {
      "title": "공공장소 예의",
      "description": "공공장소에서 큰 소리로 통화하거나 소리지르는 것을 삼가세요. 조용한 대화를 선호합니다."
    },
    {
      "title": "사진 촬영 규칙",
      "description": "일부 박물관이나 성 내부는 플래시 촬영이 금지되어 있으며, 일부 장소는 사진 촬영이 완전히 금지됩니다. 안내 표지판을 확인하시기 바랍니다."
    },
    {
      "title": "화장실 이용",
      "description": "헝가리의 공중화장실은 대부분 유료이며, 카페나 레스토랑의 화장실을 이용하려면 음료나 간단한 음식을 주문해야 하는 경우가 많습니다. 지하철역의 화장실도 보통 유료입니다."
    }
  ],
  "souvenirs": [
    {
      "title": "와인",
      "description": "헝가리의 대표적인 와인인 토카이 와인과 에그리 비커버(Egri Bikavér)가 인기입니다. 헝가리는 세계적인 와인 생산국입니다."
    },
    {
      "title": "파프리카",
      "description": "헝가리 파프리카 가루와 파프리카 페이스트가 인기 기념품입니다. 헝가리 요리의 핵심 재료입니다."
    },
    {
      "title": "헝가리 도자기",
      "description": "헝가리 전통 도자기와 수공예품이 좋은 선물이 됩니다. 헝가리의 전통 공예 기술을 만나볼 수 있습니다."
    },
    {
      "title": "헝가리 초콜릿",
      "description": "헝가리산 초콜릿과 과자가 인기입니다. 특히 부다페스트의 전통 과자점에서 구매할 수 있습니다."
    },
    {
      "title": "면세점 상품",
      "description": "헝가리 와인, 파프리카 세트 등이 면세점에서 인기입니다. 공항 면세점에서 구매할 수 있습니다."
    }
  ],
  "market": [
    {
      "title": "마트 추천템",
      "description": "Tesco, Spar 마트의 파프리카 가루, 꿀, 와인 등이 인기입니다. 살라미 같은 육가공품은 한국 반입이 금지되어 적발 시 최대 약 1000만 원의 과태료가 부과될 수 있고, 치즈 등 유제품도 대부분 반입이 제한되니 현지에서 맛보시기 바랍니다. 출발 전 농림축산검역본부 누리집에서 확인하세요."
    },
    {
      "title": "약국 상비약",
      "description": "헝가리 약국에서 구매 가능한 일반의약품들이 있습니다. 처방전 없이 구매 가능한 제품들을 찾을 수 있습니다."
    },
    {
      "title": "현지 베이커리",
      "description": "현지 베이커리에서 구매하는 전통 빵과 과자가 인기입니다. 헝가리의 전통 빵 문화를 만나볼 수 있습니다."
    },
    {
      "title": "시장 상품",
      "description": "부다페스트의 중앙시장에서 구매하는 파프리카, 꿀, 와인 등이 좋은 선물이 됩니다. 헝가리의 다양한 특산품을 구매할 수 있습니다."
    },
    {
      "title": "편의점 상품",
      "description": "편의점 커피, 에너지 음료, 여행 간식 등이 인기입니다. 24시간 운영되는 편의점이 많습니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "헝가리는 콘센트 타입 C/F(230V, 50Hz)를 사용합니다. 한국과 같은 모양이라 한국 플러그를 그대로 쓸 수 있으며, 전압도 비슷해 별도의 어댑터나 변압기가 필요 없습니다."
    },
    {
      "title": "교통 예약",
      "description": "헝가리 철도 MÁV 앱과 모바일 탑승권을 저장하는 것이 좋습니다. 온라인으로 미리 예약하면 할인을 받을 수 있습니다."
    },
    {
      "title": "교통카드",
      "description": "부다페스트에서는 Budapest Card나 BKK 일일/다회권 티켓을 구매할 수 있습니다. 지하철, 버스, 트램에서 사용 가능하며, Budapest Card는 주요 관광지 할인 혜택도 받을 수 있습니다. 티켓은 탑승 전에 반드시 개찰기에 찍어야 합니다."
    },
    {
      "title": "인터넷 연결",
      "description": "유럽 eSIM 또는 Telekom, Yettel, One(옛 Vodafone) 등 헝가리 통신사 유심을 준비하는 것이 좋습니다. 공항에서도 구매 가능하지만 온라인으로 미리 구매하면 더 저렴할 수 있습니다."
    },
    {
      "title": "유럽 eSIM",
      "link": "https://link.coupang.com/a/c5Smk3",
      "iframe": "<iframe src=\"https://coupa.ng/ckJrKH\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "여행자 보험",
      "description": "의료, 도난, 여행 지연 커버를 확인하는 여행자 보험 가입을 권장합니다. 헝가리는 의료비가 비싸므로 보험 가입이 필수입니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "헝가리는 봄(4~6월)과 가을(9~10월)이 가장 여행하기 좋은 시기입니다. 날씨가 온화하고 관광객이 상대적으로 적습니다. 여름(7~8월)은 덥지만 다뉴브 강 유람을 즐기기에 좋고, 겨울(12~2월)은 추우나 크리스마스 마켓을 즐기기에 좋습니다."
    }
  ],
  "visa": [
    {
      "title": "무비자 입국",
      "description": "한국인은 솅겐 지역(헝가리 포함)에서 180일 중 최대 90일간 무비자로 머물 수 있습니다. 여권은 솅겐 지역을 떠나는 날 기준으로 3개월 이상 남아 있어야 하고, 발급일이 10년 이내여야 합니다. 입국 심사에서 귀국 또는 다음 목적지 항공권을 요구받을 수 있으니 준비하시기 바랍니다."
    },
    {
      "title": "EES 출입국 등록",
      "description": "2026년 4월부터 솅겐 지역 출입국 시스템(EES)이 전면 시행되어, 처음 입국할 때 여권 정보와 얼굴 사진·지문을 등록합니다. 여권 도장 대신 전자 기록이 남으며, 첫 입국 때는 심사가 길어질 수 있으니 여유 있게 이동하시기 바랍니다. 사전 여행허가제(ETIAS)는 아직 시행되지 않았고 공식 시작일도 정해지지 않았습니다. 시행되면 신청비는 20유로(18세 미만·70세 이상 면제)입니다. ETIAS 신청을 유료로 대행한다는 사이트에 주의하시고, 출발 전 EU 공식 사이트(travel-europe.europa.eu)에서 확인하세요.",
      "sources": [
        { "url": "https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/european-travel-information-authorisation-system_en", "checked": "2026-11-30" },
        { "url": "https://home-affairs.ec.europa.eu/news/main-differences-between-ees-and-etias-what-travellers-need-know-2026-04-28_en", "checked": "2026-11-30" },
        { "url": "https://home-affairs.ec.europa.eu/news/european-travel-authorisation-etias-will-cost-eur-20-2025-07-17_en", "checked": "2026-11-30" }
      ]
    }
  ],
  "cities": [
    {
      "name": "Budapest",
      "nameKo": "부다페스트"
    }
  ],
  "phraseSet": "hungarian",
  "profile": {
    "capitalKo": "부다페스트",
    "region": "Europe · Central Europe",
    "regionKo": "유럽 · 중앙유럽",
    "population": 9600000,
    "languagesKo": [
      "헝가리어"
    ],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
