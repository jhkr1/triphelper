// germany 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "germany",
  "countryCode": "de",
  "isoNumeric": 276,
  "center": {
    "lat": 51.2,
    "lng": 10.4
  },
  "name": "독일",
  "nameEn": "Germany",
  "keywords": [
    "독일",
    "germany",
    "berlin",
    "munich"
  ],
  "flag": "🇩🇪",
  "languageCode": "de-DE",
  "summary": "탄탄한 교통과 규범이 돋보이는 독일 여행 필수 팁 모음.",
  "currency": {
    "code": "EUR",
    "name": "유로",
    "symbol": "€"
  },
  "manners": [
    {
      "title": "시간 약속",
      "description": "시간 약속을 철저히 지키고, 지각 시 사전에 연락하시기 바랍니다. 독일인들은 시간 약속을 매우 중요하게 생각합니다."
    },
    {
      "title": "팁 문화",
      "description": "독일에서는 식당에서 5~10% 팁을 현금으로 건네거나 카드 결제 시 추가하는 것이 일반적입니다. 서비스가 좋았으면 추가 팁을 주는 것이 예의입니다. 택시는 요금 반올림 정도로 충분하며, 호텔 벨보이에게는 가방당 1~2유로, 하우스키핑에는 하루 1~2유로 정도가 일반적입니다."
    },
    {
      "title": "쓰레기 분리수거",
      "description": "쓰레기 분리수거 규칙이 엄격하니 표기를 확인하시기 바랍니다. 독일은 환경 보호에 매우 엄격합니다."
    },
    {
      "title": "대중교통 이용",
      "description": "지하철 검표가 수시로 있으니 티켓을 꼭 소지하시기 바랍니다. 무임승차 시 높은 벌금이 부과되므로 주의가 필요합니다."
    },
    {
      "title": "개인 공간 존중",
      "description": "개인 공간을 존중하고, 조용한 톤으로 대화하시기 바랍니다. 독일인들은 조용한 대화를 선호합니다."
    },
    {
      "title": "화장실 이용",
      "description": "독일의 공중화장실과 기차역 화장실은 대부분 유료(약 0.5~1.5유로)이며, 지하철(U-Bahn)역에는 화장실이 거의 없습니다. 카페나 레스토랑 화장실은 손님용인 경우가 많으니 음료 등을 주문한 뒤 이용하는 것이 좋습니다."
    }
  ],
  "souvenirs": [
    {
      "title": "식품 및 주류",
      "description": "리터스포트 초콜릿, 레프쿠헨(Lebkuchen), 독일 맥주 등이 인기 기념품입니다. 독일의 대표적인 식품과 주류를 만나볼 수 있습니다."
    },
    {
      "title": "전통 공예품",
      "description": "에르츠게비르게 지방의 호두까기 인형과 향 피우는 인형(Räuchermännchen), 전통 맥주잔(Bierkrug) 등이 인기 전통 공예품입니다."
    },
    {
      "title": "크리스마스 마켓 상품",
      "description": "크리스마스 마켓 글뤼바인 컵, 오너먼트 등이 좋은 선물이 됩니다. 독일의 대표적인 크리스마스 마켓 상품들을 만나볼 수 있습니다."
    },
    {
      "title": "독일 브랜드",
      "description": "포르쉐/벤츠 미니어처, 독일제 주방용품 등이 인기입니다. 독일의 대표적인 브랜드 제품들을 구매할 수 있습니다."
    },
    {
      "title": "면세점 상품",
      "description": "4711 오드콜로뉴, 니베아 세트 등이 면세점에서 인기입니다. 공항 면세점에서 구매할 수 있습니다."
    }
  ],
  "market": [
    {
      "title": "DM 드럭스토어",
      "description": "바세린 립밤, Balea 화장품, 비타민 등이 DM 드럭스토어에서 인기입니다. 독일의 대표적인 드럭스토어입니다."
    },
    {
      "title": "마트 상품",
      "description": "REWE, Edeka에서는 머스터드, 프레첼 과자, 티칸네(Teekanne) 차 등을 저렴하게 살 수 있습니다. 소시지 등 육가공품과 치즈 등 유제품은 한국 입국 시 휴대 반입이 금지되어 과태료가 부과될 수 있습니다."
    },
    {
      "title": "약국 추천템",
      "description": "Kytta Salbe, Voltaren 젤 등이 약국에서 인기입니다. 처방전 없이 구매 가능한 일반의약품입니다."
    },
    {
      "title": "과자 및 초콜릿",
      "description": "Rittersport 초콜릿, Haribo 젤리 등이 인기입니다. 독일의 대표적인 과자와 초콜릿을 만나볼 수 있습니다."
    },
    {
      "title": "자연 화장품",
      "description": "dm의 Alverde, Rossmann의 Alterra 자연 화장품이 저렴하고 인기 있습니다. 독일의 천연 화장품 브랜드를 만나볼 수 있습니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "독일은 콘센트 타입 C/F (230V, 50Hz)를 사용합니다. 유럽식 플러그가 필요하며, 대부분의 현대 전자제품이 110V~240V를 지원하므로 전압 변환기는 필요 없을 수 있습니다. 여행 전 기기의 전압 지원 범위를 확인하시기 바랍니다."
    },
    {
      "title": "교통 예약",
      "description": "독일 철도 DB Navigator 앱과 QR 티켓을 저장하는 것이 좋습니다. 온라인으로 미리 예약하면 할인을 받을 수 있습니다."
    },
    {
      "title": "교통카드",
      "description": "베를린과 뮌헨 모두 1회권과 1일권을 BVG·MVV 앱이나 발매기에서 살 수 있으며, 베를린에서는 관광용 Berlin WelcomeCard도 있습니다. 발매기에서 산 종이 승차권은 승강장 개찰기에 각인해야 하는 경우가 있고, 검표가 수시로 이루어지므로 승차권을 항상 소지해야 합니다. 체류가 길다면 전국 근거리·지역 교통을 무제한 이용하는 월 구독형 도이칠란트티켓(2026년 월 63유로, 2027년 1월부터 월 66.80유로, 해지 신청 필요)도 고려해 보세요. 요금은 변동될 수 있으니 출발 전 공식 사이트에서 확인하세요.",
      "sources": [
        { "url": "https://www.stmb.bayern.de/med/pressemitteilungen/pressearchiv/2026/115/index.php", "checked": "2026-11-30" }
      ]
    },
    {
      "title": "인터넷 연결",
      "description": "유럽 eSIM 또는 Telekom, Vodafone 유심을 준비하는 것이 좋습니다. 공항에서도 구매 가능하지만 온라인으로 미리 구매하면 더 저렴합니다."
    },
    {
      "title": "유럽 eSIM",
      "link": "https://link.coupang.com/a/c5Smk3",
      "iframe": "<iframe src=\"https://coupa.ng/ckJrKH\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "일요일 휴무",
      "description": "일요일엔 상점이 대부분 휴무이니 식료품을 미리 준비하는 것이 좋습니다. 일부 편의점이나 기차역 상점은 영업하지만 대부분의 상점은 휴무입니다."
    },
    {
      "title": "여행자 보험",
      "description": "의료, 항공 지연, 수하물 보장을 포함한 여행자 보험 가입을 권장합니다. 독일은 의료비가 비싸므로 보험 가입이 필수입니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "독일은 봄(4~6월)과 가을(9~10월)이 가장 여행하기 좋은 시기입니다. 날씨가 온화하고 관광객이 상대적으로 적습니다. 여름(7~8월)은 따뜻하지만 관광객이 많고, 겨울(12~2월)은 추우나 크리스마스 마켓과 스키를 즐기기에 좋습니다."
    }
  ],
  "visa": [
    {
      "title": "무비자 입국",
      "description": "한국인은 독일을 포함한 솅겐 지역에서 180일 중 최대 90일까지 비자 없이 체류할 수 있습니다. 여권은 솅겐 지역 출국 예정일 기준 3개월 이상 유효해야 하며, 발급일이 10년 이내여야 합니다. 입국 심사 시 귀국(또는 제3국행) 항공권, 숙소, 체류 경비를 증명할 자료를 요구받을 수 있습니다."
    },
    {
      "title": "EES 출입국 등록",
      "description": "2026년 4월부터 솅겐 지역 출입국 시 여권 도장 대신 EES(출입국 시스템)에 얼굴 사진과 지문(만 12세 미만은 지문 제외)이 등록됩니다. 첫 입국 시 등록 절차로 대기 시간이 길어질 수 있습니다. ETIAS(유럽 사전 여행 허가)는 아직 시행되지 않았고 공식 시행일도 정해지지 않아 지금은 신청할 필요가 없습니다. 시행되면 신청비는 20유로(18세 미만·70세 이상 면제)입니다. 유료 대행 사이트에 주의하시고, 출발 전 공식 사이트(travel-europe.europa.eu)에서 확인하세요.",
      "sources": [
        { "url": "https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/european-travel-information-authorisation-system_en", "checked": "2026-11-30" },
        { "url": "https://home-affairs.ec.europa.eu/news/main-differences-between-ees-and-etias-what-travellers-need-know-2026-04-28_en", "checked": "2026-11-30" },
        { "url": "https://home-affairs.ec.europa.eu/news/european-travel-authorisation-etias-will-cost-eur-20-2025-07-17_en", "checked": "2026-11-30" }
      ]
    }
  ],
  "cities": [
    {
      "name": "Berlin",
      "nameKo": "베를린"
    },
    {
      "name": "Munich",
      "nameKo": "뮌헨"
    },
    {
      "name": "Frankfurt",
      "nameKo": "프랑크푸르트"
    }
  ],
  "phraseSet": "german",
  "profile": {
    "capitalKo": "베를린",
    "region": "Europe · Western Europe",
    "regionKo": "유럽 · 서유럽",
    "population": 83500000,
    "languagesKo": [
      "독일어"
    ],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
