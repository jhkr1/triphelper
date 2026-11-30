// italy 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "italy",
  "countryCode": "it",
  "isoNumeric": 380,
  "center": {
    "lat": 42,
    "lng": 12.5
  },
  "name": "이탈리아",
  "nameEn": "Italy",
  "keywords": [
    "이탈리아",
    "italy",
    "로마",
    "venice"
  ],
  "flag": "🇮🇹",
  "languageCode": "it-IT",
  "summary": "역사와 미식이 가득한 이탈리아 여행을 수월하게 도와줄 가이드.",
  "currency": {
    "code": "EUR",
    "name": "유로",
    "symbol": "€"
  },
  "manners": [
    {
      "title": "코페르토(자리세)",
      "description": "식당에서는 1~2유로의 코페르토(자리세)가 포함될 수 있습니다. 이는 테이블 사용료로 별도로 청구되는 경우가 많습니다."
    },
    {
      "title": "팁 문화",
      "description": "이탈리아에서는 계산서에 'coperto'(자리세)나 'servizio'(서비스 요금)가 포함되어 있으면 추가 팁이 필요하지 않습니다. 서비스에 만족했다면 소액의 팁(몇 유로)을 남기는 경우가 있지만, 필수는 아닙니다. 택시는 요금 반올림 또는 짧은 거리면 1유로 추가가 일반적이며, 호텔 벨보이에게는 가방당 1유로, 하우스키핑에는 하루 1유로 정도가 일반적입니다."
    },
    {
      "title": "성당 방문",
      "description": "성당 방문 시 짧은 하의, 민소매는 제한되니 얇은 가디건을 준비하시기 바랍니다. 일부 성당에서는 가디건을 대여해주기도 합니다."
    },
    {
      "title": "소매치기 주의",
      "description": "도시 관광지에서는 소매치기에 주의하고, 가방을 앞으로 메는 것이 좋습니다. 특히 로마, 밀라노, 나폴리 등 대도시에서는 더욱 주의가 필요합니다."
    },
    {
      "title": "대중교통 이용",
      "description": "종이 승차권은 지하철은 개찰구에서, 버스와 트램은 탑승 즉시 차내 개찰기에 각인해야 합니다. 비접촉 카드로 결제했다면 같은 카드를 태그하면 됩니다. 각인하지 않으면 무임승차로 간주되어 높은 벌금이 부과될 수 있습니다."
    },
    {
      "title": "화장실 이용",
      "description": "이탈리아의 공중화장실은 대부분 유료이며, 카페나 레스토랑의 화장실을 이용하려면 음료나 간단한 음식을 주문해야 하는 경우가 많습니다. 지하철역의 화장실도 보통 유료입니다."
    }
  ],
  "souvenirs": [
    {
      "title": "식품 기념품",
      "description": "모데나 발사믹 식초, 트러플 오일, 올리브오일 등이 인기 기념품입니다. 이탈리아의 대표적인 미식 문화를 담은 선물로 좋습니다."
    },
    {
      "title": "전통 공예품",
      "description": "베네치아 무라노 글라스, 가죽 장인 제품 등이 인기입니다. 이탈리아의 전통 공예 기술을 만나볼 수 있습니다."
    },
    {
      "title": "커피 제품",
      "description": "에스프레소 커피, 카페 보르본 캡슐 등이 좋은 선물이 됩니다. 이탈리아의 커피 문화를 집에서 즐길 수 있습니다."
    },
    {
      "title": "파스타 및 소스",
      "description": "파스타, 페스토 소스, 리몬첼로 등이 인기입니다. 그라나 파다노 등 치즈는 한국 입국 시 휴대 반입이 금지된 유제품이니 현지에서 즐기시기 바랍니다."
    },
    {
      "title": "면세점 상품",
      "description": "구찌, 프라다 등 이탈리아 명품이 면세점에서 인기입니다. 공항 면세점이나 아웃렛에서 구매할 수 있습니다."
    }
  ],
  "market": [
    {
      "title": "마트 추천템",
      "description": "Coop/Esselunga 마트의 파스타, 티라미수 재료 등이 인기입니다. 이탈리아의 대표적인 식재료들을 저렴하게 구매할 수 있습니다."
    },
    {
      "title": "Eataly 상품",
      "description": "Eataly의 파스타 소스, 바질 페스토, 디저트 등이 구매 가능합니다. 이탈리아의 고급 식재료들을 만나볼 수 있습니다."
    },
    {
      "title": "약국 상비약",
      "description": "Tachipirina(진통제), 멀티비타민 등이 약국에서 인기입니다. 처방전 없이 구매 가능한 일반의약품입니다."
    },
    {
      "title": "치즈 및 햄",
      "description": "파르미지아노 레지아노, 프로슈토 등은 현지에서 맛보시기 바랍니다. 육가공품과 치즈 등 유제품은 한국 입국 시 휴대 반입이 금지되어 과태료가 부과될 수 있습니다. 선물용으로는 파스타, 발사믹 식초, 페스토 등이 좋습니다."
    },
    {
      "title": "천연 화장품",
      "description": "L'Erbolario 천연 화장품, 핸드크림 등이 인기입니다. 이탈리아의 천연 화장품 브랜드를 만나볼 수 있습니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "이탈리아는 콘센트 타입 C/F/L (230V, 50Hz)를 사용합니다. L 타입 멀티어댑터를 추천하며, 대부분의 현대 전자제품이 110V~240V를 지원하므로 전압 변환기는 필요 없을 수 있습니다. 여행 전 기기의 전압 지원 범위를 확인하시기 바랍니다."
    },
    {
      "title": "교통 예약",
      "description": "Trenitalia, Italo 열차 모바일 티켓을 저장하는 것이 좋습니다. 온라인으로 미리 예약하면 할인을 받을 수 있습니다."
    },
    {
      "title": "교통카드",
      "description": "로마에서는 100분 승차권(BIT)이나 1일권 등을 살 수 있고, 로마와 밀라노 모두 지하철 개찰구와 버스에서 비접촉 신용카드나 스마트폰으로 바로 결제(tap&go)할 수 있습니다. 종이 승차권은 지하철은 개찰구에서, 버스와 트램은 탑승 즉시 차내 개찰기에 각인해야 하며, 각인하지 않으면 높은 벌금이 부과됩니다. 요금은 변동될 수 있으니 출발 전 공식 사이트에서 확인하세요."
    },
    {
      "title": "인터넷 연결",
      "description": "TIM, Vodafone 이탈리아 유심/eSIM을 사전 구매하는 것이 좋습니다. 공항에서도 구매 가능하지만 온라인으로 미리 구매하면 더 저렴합니다."
    },
    {
      "title": "유럽 eSIM",
      "link": "https://link.coupang.com/a/c5Smk3",
      "iframe": "<iframe src=\"https://coupa.ng/ckJrKH\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "도시세 준비",
      "description": "도시세(City Tax)는 현금 결제가 필요할 수 있으니 소액 유로를 준비하는 것이 좋습니다. 일부 호텔에서는 카드 결제도 가능합니다."
    },
    {
      "title": "여행자 보험",
      "description": "의료 서비스, 도난 보장을 포함한 여행자 보험 가입을 권장합니다. 이탈리아는 소매치기가 빈번하므로 보험 가입이 중요합니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "이탈리아는 봄(4~6월)과 가을(9~10월)이 가장 여행하기 좋은 시기입니다. 날씨가 온화하고 관광객이 상대적으로 적습니다. 여름(7~8월)은 매우 덥고 관광객이 많지만 해변 지역을 즐기기에 좋고, 겨울(12~2월)은 추우나 크리스마스와 스키를 즐기기에 좋습니다."
    }
  ],
  "visa": [
    {
      "title": "무비자 입국",
      "description": "한국인은 이탈리아를 포함한 솅겐 지역에서 180일 중 최대 90일까지 비자 없이 체류할 수 있습니다. 여권은 솅겐 지역 출국 예정일 기준 3개월 이상 유효해야 하며, 발급일이 10년 이내여야 합니다. 입국 심사 시 귀국(또는 제3국행) 항공권, 숙소, 체류 경비를 증명할 자료를 요구받을 수 있습니다."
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
      "name": "Rome",
      "nameKo": "로마"
    },
    {
      "name": "Venice",
      "nameKo": "베네치아"
    },
    {
      "name": "Florence",
      "nameKo": "피렌체"
    }
  ],
  "phraseSet": "italian",
  "profile": {
    "capitalKo": "로마",
    "region": "Europe · Southern Europe",
    "regionKo": "유럽 · 남유럽",
    "population": 58900000,
    "languagesKo": [
      "이탈리아어"
    ],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
