// united-states 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "united-states",
  "countryCode": "us",
  "isoNumeric": 840,
  "center": {
    "lat": 38.5,
    "lng": -97
  },
  "name": "미국",
  "nameEn": "United States",
  "keywords": [
    "미국",
    "usa",
    "united states",
    "america"
  ],
  "flag": "🇺🇸",
  "languageCode": "en-US",
  "summary": "넓은 대륙 여행에 대비한 미국 여행 필수 준비 사항.",
  "currency": {
    "code": "USD",
    "name": "미국 달러",
    "symbol": "$"
  },
  "manners": [
    {
      "title": "팁 문화",
      "description": "레스토랑과 택시에서 15~20% 팁이 일반적입니다. 서비스 요금이 포함되어 있지 않은 경우가 많으므로 팁을 준비하는 것이 필수입니다."
    },
    {
      "title": "입국 심사",
      "description": "입국 심사 시 농산물, 육류, 현금 1만 달러 이상 소지 여부를 신고해야 합니다. 신고하지 않으면 벌금이 부과될 수 있으므로 주의가 필요합니다."
    },
    {
      "title": "교통",
      "description": "대중교통보다는 자동차 이동이 많으니 교통규칙을 숙지하시기 바랍니다. 특히 주별로 교통법규가 다를 수 있으므로 주의가 필요합니다."
    },
    {
      "title": "사진 촬영",
      "description": "사진 촬영은 개인 주택, 군사 시설 앞에서는 허가 없이 삼가시기 바랍니다. 사진 촬영이 금지된 곳에서는 안내 표지판을 확인하세요."
    },
    {
      "title": "주류 구매",
      "description": "주류 구매는 ID 확인이 필수이므로 여권을 항상 지참하시기 바랍니다. 만 21세 이상만 주류를 구매할 수 있습니다."
    },
    {
      "title": "화장실 이용",
      "description": "미국은 공중화장실이 많지 않은 편이며, 카페·패스트푸드점 화장실은 대부분 손님만 이용할 수 있습니다(스타벅스도 2025년부터 구매 고객 전용). 쇼핑몰, 대형마트, 공원, 박물관, 고속도로 휴게소 화장실은 무료로 이용할 수 있는 경우가 많습니다."
    }
  ],
  "souvenirs": [
    {
      "title": "주류 및 식품",
      "description": "지역 특산 위스키, 크래프트 맥주, 메이플 시럽 등이 인기 기념품입니다. 각 주별로 특색 있는 주류와 식품을 구매할 수 있습니다."
    },
    {
      "title": "아웃도어 브랜드",
      "description": "메이드 인 USA 아웃도어 브랜드 굿즈(Patagonia, REI 등)가 인기입니다. 미국의 고품질 아웃도어 제품들을 만나볼 수 있습니다."
    },
    {
      "title": "기념품",
      "description": "국립공원 기념품, 주별 엽서, 마그넷 등이 좋은 선물이 됩니다. 각 주와 국립공원의 특색 있는 기념품을 구매할 수 있습니다."
    },
    {
      "title": "전자제품",
      "description": "애플, 마이크로소프트 등 전자제품 신제품이 인기입니다. 미국에서 출시된 최신 제품을 저렴하게 구매할 수 있습니다."
    },
    {
      "title": "면세점 상품",
      "description": "유명 화장품 세트, 디자이너 아웃렛 한정 에디션 등이 면세점에서 인기입니다. 공항 면세점이나 아웃렛에서 구매할 수 있습니다."
    }
  ],
  "market": [
    {
      "title": "Trader Joe's 추천템",
      "description": "에브리띵 베이글 시즈닝, 냉동 만두 등이 Trader Joe's에서 인기입니다. 독특한 식품들을 저렴하게 구매할 수 있습니다."
    },
    {
      "title": "Whole Foods",
      "description": "유기농 간식, Kombucha 음료 등이 Whole Foods에서 구매 가능합니다. 건강한 식품들을 만나볼 수 있습니다."
    },
    {
      "title": "약국 상비약",
      "description": "타이레놀, 네이처메이드 비타민 등이 약국(CVS, Walgreens)에서 인기입니다. 처방전 없이 구매 가능한 일반의약품입니다."
    },
    {
      "title": "Costco 상품",
      "description": "전기담요, 멀티비타민, 단백질 바 등이 Costco에서 구매 가능합니다. 대량 구매 시 더욱 저렴합니다."
    },
    {
      "title": "Target 상품",
      "description": "여행용 세면도구, 미니 응급약 키트 등이 Target에서 구매 가능합니다. 실용적인 여행용품들을 만나볼 수 있습니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "미국은 콘센트 타입 A/B (120V, 60Hz)를 사용합니다. 전압 차이로 전압 변환기가 필요할 수 있으므로 여행 전 기기의 전압 지원 범위를 확인하시기 바랍니다."
    },
    {
      "title": "입국 서류",
      "description": "ESTA 또는 비자, 여권 유효기간을 미리 확인하시기 바랍니다. ESTA는 온라인으로 신청할 수 있으며, 승인까지 시간이 걸릴 수 있습니다."
    },
    {
      "title": "기내 수하물 규정",
      "description": "TSA 규정에 맞는 액체류 100ml 이하를 지퍼백에 준비하시기 바랍니다. 기내 반입 시 별도 검사를 받게 됩니다."
    },
    {
      "title": "인터넷 연결",
      "description": "현지 SIM/eSIM 또는 T-Mobile, AT&T를 공항에서 구입할 수 있습니다. 온라인으로 미리 구매하면 더 저렴합니다."
    },
    {
      "title": "미국/캐나다/멕시코 eSIM",
      "link": "https://link.coupang.com/a/c5Skau",
      "iframe": "<iframe src=\"https://coupa.ng/ckJrHa\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "여행자 보험",
      "description": "의료비가 비싸므로 높은 보장액으로 가입하는 것을 권장합니다. 미국의 의료비는 매우 비싸므로 보험 가입이 필수입니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "미국은 지역별로 기후가 다르지만, 일반적으로 봄(4~6월)과 가을(9~10월)이 가장 여행하기 좋은 시기입니다. 뉴욕, 시카고 등 동부는 봄과 가을이 온화하고, 캘리포니아는 연중 온화합니다. 여름(6~8월)은 전국적으로 덥지만 야외 활동에 좋고, 겨울(12~2월)은 북부 지역이 춥지만 스키를 즐기기에 좋습니다."
    }
  ],
  "visa": [
    {
      "title": "ESTA 신청 필요",
      "description": "한국인은 미국 입국 시 ESTA(전자여행허가) 신청이 필요합니다. 관광 목적으로 90일간 체류 가능하며, 온라인으로 신청할 수 있습니다. 승인까지 72시간 이내 소요되며, 유효기간은 2년입니다."
    },
    {
      "title": "ESTA 신청 방법",
      "description": "미국 국토안보부 공식 웹사이트(esta.cbp.dhs.gov)나 공식 앱에서 신청할 수 있습니다. 수수료는 40.62달러(2026년 10월 16일부터)이며 물가에 따라 매년 조정되므로, 출발 전 공식 사이트에서 확인하세요. 대행 사이트는 추가 수수료를 받으니 주의하시기 바랍니다. 승인 여부는 이메일로 통보됩니다.",
      "sources": [
        { "url": "https://public-inspection.federalregister.gov/2026-20185.pdf", "checked": "2026-11-30" }
      ]
    }
  ],
  "cities": [
    {
      "name": "New York",
      "nameKo": "뉴욕"
    },
    {
      "name": "Los Angeles",
      "nameKo": "로스앤젤레스"
    },
    {
      "name": "San Francisco",
      "nameKo": "샌프란시스코"
    }
  ],
  "phraseSet": "english",
  "profile": {
    "capitalKo": "워싱턴 D.C.",
    "region": "Americas · North America",
    "regionKo": "아메리카 · 북아메리카",
    "population": 340000000,
    "languagesKo": [
      "영어"
    ],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
