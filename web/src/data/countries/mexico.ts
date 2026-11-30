// mexico 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "mexico",
  "countryCode": "mx",
  "isoNumeric": 484,
  "center": {
    "lat": 23.5,
    "lng": -102
  },
  "name": "멕시코",
  "nameEn": "Mexico",
  "keywords": [
    "멕시코",
    "mexico",
    "cancun",
    "mexico city"
  ],
  "flag": "🇲🇽",
  "languageCode": "es-MX",
  "summary": "다채로운 음식과 문화가 매력인 멕시코 여행 준비 가이드.",
  "currency": {
    "code": "MXN",
    "name": "멕시코 페소",
    "symbol": "$"
  },
  "manners": [
    {
      "title": "팁 문화",
      "description": "멕시코에서는 레스토랑에서 10~15% 팁이 일반적이고, 카드 결제 시 팁 입력 가능 여부를 확인하시기 바랍니다. 서비스가 좋았으면 추가 팁을 주는 것이 예의입니다. 택시는 요금 반올림 정도로 충분하며, 호텔 벨보이에게는 가방당 20~50 페소, 하우스키핑에는 하루 20~50 페소 정도가 일반적입니다."
    },
    {
      "title": "택시 및 투어 팁",
      "description": "택시나 투어 기사에게는 소액 페소로 팁을 준비하는 것이 좋습니다. 보통 10~20 페소 정도가 적당합니다."
    },
    {
      "title": "수돗물 주의",
      "description": "수돗물은 바로 마시지 말고, 생수를 구입하거나 정수기를 사용하시기 바랍니다. 멕시코의 수돗물은 외국인에게는 안전하지 않을 수 있습니다."
    },
    {
      "title": "야간 안전",
      "description": "야간에는 인적 드문 골목을 피하고, 공용 택시보다는 라이드셰어(Uber, Didi 등)를 이용하는 것이 안전합니다."
    },
    {
      "title": "시장 흥정",
      "description": "시장 흥정 시 웃으며 정중하게 가격을 협상하시기 바랍니다. 흥정은 멕시코 시장 문화의 일부입니다."
    },
    {
      "title": "화장실 이용",
      "description": "멕시코의 공중화장실은 대부분 유료이며, 카페나 레스토랑의 화장실을 이용하려면 음료나 간단한 음식을 주문해야 하는 경우가 많습니다. 일부 공중화장실은 휴지가 없을 수 있으니 휴지를 준비하는 것이 좋습니다."
    }
  ],
  "souvenirs": [
    {
      "title": "주류 및 식품",
      "description": "테킬라, 메스칼, 멕시코 초콜릿 등이 인기 기념품입니다. 멕시코의 대표적인 주류와 식품을 만나볼 수 있습니다."
    },
    {
      "title": "전통 공예품",
      "description": "오악사카 직조품, 전통 세라믹 '탈라베라' 등이 인기입니다. 멕시코의 전통 공예 기술을 만나볼 수 있습니다."
    },
    {
      "title": "아트 프린트",
      "description": "프리다 칼로, 디에고 리베라의 작품을 담은 아트 프린트 등이 좋은 선물이 됩니다. 멕시코를 대표하는 화가들의 작품을 구매할 수 있습니다."
    },
    {
      "title": "향신료 및 소스",
      "description": "치폴레 소스, 살사, 타코 시즈닝 등이 인기입니다. 멕시코 요리를 집에서 재현할 수 있는 재료들을 구매할 수 있습니다."
    },
    {
      "title": "면세점 상품",
      "description": "향신료 세트, 트로피칼 럼 등이 면세점에서 인기입니다. 공항 면세점에서 구매할 수 있습니다."
    }
  ],
  "market": [
    {
      "title": "마트 추천템",
      "description": "Soriana/La Comer 마트의 토르티야 칩, 살사, 마사 아리나(옥수수 가루) 등이 인기입니다. 멕시코의 대표적인 식재료들을 저렴하게 구매할 수 있습니다."
    },
    {
      "title": "약국 추천템",
      "description": "Vick VapoRub, Next 감기약 등이 약국에서 인기입니다. 처방전 없이 구매 가능한 일반의약품입니다."
    },
    {
      "title": "현지 인기 간식",
      "description": "Duvalin, Pulparindo, Lucas 스낵 등이 인기입니다. 멕시코의 대표적인 간식들을 만나볼 수 있습니다."
    },
    {
      "title": "열대과일 및 향신료",
      "description": "Chedraui의 열대과일 건조칩, 향신료 믹스 등이 좋은 선물이 됩니다. 멕시코의 다양한 열대과일과 향신료를 구매할 수 있습니다."
    },
    {
      "title": "편의점 상품",
      "description": "Oxxo 편의점 커피, 에너지 음료, 여행 간식 등이 인기입니다. 24시간 운영되며 전국 어디서나 쉽게 찾을 수 있습니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "멕시코는 콘센트 타입 A/B (127V, 60Hz)를 사용합니다. 미국과 동일한 플러그를 사용하며, 대부분의 현대 전자제품이 110V~240V를 지원하므로 전압 변환기는 필요 없을 수 있습니다. 여행 전 기기의 전압 지원 범위를 확인하시기 바랍니다."
    },
    {
      "title": "입국 서류",
      "description": "항공편으로 입국하면 종이 FMM 관광카드 대신 여권 입국 도장이나 디지털 FMM(FMMD)으로 체류 허가 일수가 기록됩니다. 멕시코 이민청(INM) 누리집에서 디지털 FMM을 내려받아 보관하고, 출국할 때 요청하면 보여 줄 수 있도록 하시기 바랍니다. 육로로 입국할 때는 FMM을 따로 작성해야 합니다. 절차가 자주 바뀌니 출발 전 공식 사이트에서 확인하세요."
    },
    {
      "title": "인터넷 연결",
      "description": "Telcel, AT&T 멕시코용 eSIM/유심을 사전 준비하는 것이 좋습니다. 공항에서도 구매 가능하지만 온라인으로 미리 구매하면 더 저렴합니다."
    },
    {
      "title": "미국/캐나다/멕시코 eSIM",
      "link": "https://link.coupang.com/a/c5Skau",
      "iframe": "<iframe src=\"https://coupa.ng/ckJrHa\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "교통카드",
      "description": "멕시코시티 지하철은 종이 승차권이 폐지되어 충전식 통합교통카드(Tarjeta de Movilidad Integrada, MI)가 있어야 탈 수 있습니다. 역 매표소나 자동판매기에서 구매·충전할 수 있으며, 메트로버스, 경전철, 트롤리버스, 케이블카에서도 사용할 수 있습니다. 출퇴근 시간에는 매우 혼잡하니 소지품에 주의하시기 바랍니다."
    },
    {
      "title": "칸쿤 관광세(VISITAX)",
      "description": "칸쿤·툴룸 등 킨타나로오주를 여행하는 외국인 관광객은 주 관광세 비지택스(VISITAX)를 내야 합니다. 공식 사이트(visitax.gob.mx)에서 내고 영수증을 보관하세요. 비슷한 이름의 대행 사이트에 주의하세요.",
      "sources": [
        { "url": "https://visitax.gob.mx/sitio/", "checked": "2026-11-30" }
      ]
    },
    {
      "title": "여행자 보험",
      "description": "의료, 도난, 자연재해 커버를 확인하는 여행자 보험 가입을 권장합니다. 멕시코는 의료비가 비싸므로 보험 가입이 필수입니다."
    }
  ],
  "visa": [
    {
      "title": "무비자 입국",
      "description": "한국인은 관광 목적으로 최대 180일까지 무비자로 머물 수 있습니다. 다만 실제 체류 가능 일수는 입국 심사관이 정해 여권 도장이나 디지털 입국 기록에 적어 주며, 180일보다 짧게 허가되는 경우도 많습니다. 여권은 체류 기간 내내 유효해야 하며, 항공사 탑승 문제를 피하려면 6개월 이상 남겨 두는 것이 안전합니다. 돌아가는 항공권과 숙소 예약 내역을 준비하시기 바랍니다."
    }
  ],
  "cities": [
    {
      "name": "Mexico City",
      "nameKo": "멕시코시티"
    },
    {
      "name": "Cancun",
      "nameKo": "칸쿤"
    },
    {
      "name": "Guadalajara",
      "nameKo": "과달라하라"
    }
  ],
  "phraseSet": "spanish",
  "profile": {
    "capitalKo": "멕시코시티",
    "region": "Americas · North America",
    "regionKo": "아메리카 · 북아메리카",
    "population": 129000000,
    "languagesKo": [
      "스페인어"
    ],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
