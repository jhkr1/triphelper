// greece 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "greece",
  "countryCode": "gr",
  "isoNumeric": 300,
  "center": {
    "lat": 39,
    "lng": 22.5
  },
  "name": "그리스",
  "nameEn": "Greece",
  "keywords": [
    "그리스",
    "greece",
    "athens",
    "santorini"
  ],
  "flag": "🇬🇷",
  "languageCode": "el-GR",
  "summary": "지중해의 햇살을 만끽할 수 있는 그리스 여행 핵심 가이드.",
  "currency": {
    "code": "EUR",
    "name": "유로",
    "symbol": "€"
  },
  "manners": [
    {
      "title": "팁 문화",
      "description": "그리스에서는 레스토랑 팁은 5~10% 정도, 현금으로 남기는 것이 일반적입니다. 서비스가 좋았으면 추가 팁을 주는 것이 예의입니다. 택시는 요금 반올림 정도로 충분하며, 호텔 벨보이에게는 가방당 1유로, 하우스키핑에는 하루 1유로 정도가 일반적입니다."
    },
    {
      "title": "교회/수도원 방문",
      "description": "교회나 수도원 방문 시 어깨와 무릎을 가린 복장을 준비하시기 바랍니다. 일부 장소에서는 가디건이나 스카프를 대여해주기도 합니다."
    },
    {
      "title": "현금 준비",
      "description": "섬 지역에서는 현금 사용이 잦으니 잔돈을 준비하는 것이 좋습니다. 특히 작은 섬에서는 카드 결제가 어려울 수 있습니다."
    },
    {
      "title": "대중교통 이용",
      "description": "대중교통 탑승권은 사전에 구매해 개찰기에 찍어야 합니다. 찍지 않으면 무임승차로 간주되어 벌금이 부과될 수 있습니다."
    },
    {
      "title": "사진 촬영 규칙",
      "description": "교회나 수도원 내부는 플래시 촬영이 금지되어 있으며, 일부 장소는 사진 촬영이 완전히 금지됩니다. 안내 표지판을 확인하시기 바랍니다. 사람들의 사진을 찍을 때는 반드시 허락을 받으세요."
    },
    {
      "title": "화장실 이용",
      "description": "그리스는 공중화장실이 많지 않고, 관광지·교통 터미널이나 아크로폴리스 같은 주요 유적지에서는 유료인 경우가 많습니다. 카페·레스토랑 화장실은 보통 손님만 쓸 수 있습니다. 배관이 좁아 사용한 휴지는 변기에 넣지 말고 옆 휴지통에 버리는 것이 일반적이며, 휴지가 없는 곳도 있으니 챙기는 것이 좋습니다."
    }
  ],
  "souvenirs": [
    {
      "title": "식품 기념품",
      "description": "올리브오일, 허니, 피스타치오 등이 인기 기념품입니다. 그리스의 대표적인 식품을 만나볼 수 있습니다."
    },
    {
      "title": "디저트",
      "description": "그리스 요거트 파우더, 할바 디저트 등이 좋은 선물이 됩니다. 그리스의 전통 디저트를 구매할 수 있습니다."
    },
    {
      "title": "전통 공예품",
      "description": "산토리니 블루 앤 화이트 도자기, 이콘 이미지 등이 인기입니다. 그리스의 전통 공예품을 만나볼 수 있습니다."
    },
    {
      "title": "주류",
      "description": "코린도스 와인, 우조(아니스 술) 등이 인기입니다. 그리스의 대표적인 주류를 구매할 수 있습니다."
    },
    {
      "title": "면세점 상품",
      "description": "코레스(Korres) 천연 화장품 세트 등이 면세점에서 인기입니다. 공항 면세점에서 구매할 수 있습니다."
    }
  ],
  "market": [
    {
      "title": "마트 추천템",
      "description": "AB 바실로풀로스 마트의 올리브, 올리브오일, 허브 등이 인기입니다. 그리스의 대표 식재료를 저렴하게 구매할 수 있습니다. 페타 등 치즈는 한국 반입이 대부분 제한되니 현지에서 맛보시기 바랍니다."
    },
    {
      "title": "약국 추천템",
      "description": "Korres, Apivita 스킨케어 등이 약국에서 인기입니다. 그리스의 인기 스킨케어 제품들을 구매할 수 있습니다."
    },
    {
      "title": "현지 베이커리",
      "description": "현지 베이커리에서 스파나코피타, 바클라바 등을 구매할 수 있습니다. 그리스의 전통 빵과 디저트를 만나볼 수 있습니다."
    },
    {
      "title": "Agora 시장",
      "description": "Agora 시장의 허브 티, 향신료 믹스 등이 좋은 선물이 됩니다. 그리스의 다양한 허브와 향신료를 구매할 수 있습니다."
    },
    {
      "title": "Mastiha 제품",
      "description": "Mastiha 기반 껌, 스킨케어 제품 등이 인기입니다. 그리스의 특산품인 Mastiha를 활용한 제품들을 만나볼 수 있습니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "그리스는 콘센트 타입 C/F(230V, 50Hz)를 사용합니다. 한국과 같은 모양이라 한국 플러그를 그대로 쓸 수 있으며, 전압도 비슷해 별도의 어댑터나 변압기가 필요 없습니다."
    },
    {
      "title": "페리 예약",
      "description": "페리표는 온라인 사전 예약 후 모바일 탑승권을 저장하는 것이 좋습니다. 특히 성수기에는 예약이 어려울 수 있으니 미리 예약하시기 바랍니다."
    },
    {
      "title": "교통카드",
      "description": "아테네에서는 Ath.ena Card를 구매하거나 일일 티켓을 사용할 수 있습니다. 지하철, 버스, 트램에서 사용 가능하며, 티켓은 탑승 전에 반드시 개찰기에 찍어야 합니다. 찍지 않으면 무임승차로 간주되어 벌금이 부과됩니다."
    },
    {
      "title": "인터넷 연결",
      "description": "Cosmote, Vodafone eSIM/유심을 준비하는 것이 좋습니다. 공항에서도 구매 가능하지만 온라인으로 미리 구매하면 더 저렴합니다."
    },
    {
      "title": "유럽 eSIM",
      "link": "https://link.coupang.com/a/c5Smk3",
      "iframe": "<iframe src=\"https://coupa.ng/ckJrKH\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "섬 여행 준비",
      "description": "섬 여행 시 방충제, 자외선 차단제, 모자가 필수입니다. 그리스의 섬은 햇빛이 강하고 모기가 많을 수 있습니다."
    },
    {
      "title": "숙박 요금·크루즈 하선 요금",
      "description": "그리스 숙소는 숙박비와 별도로 1박마다 기후위기 대응 요금(climate resilience fee)을 받으며, 금액은 숙소 등급과 계절에 따라 다릅니다. 크루즈로 섬에 내릴 때도 승객마다 하선 요금이 붙습니다.",
      "sources": [
        { "url": "https://minfin.gov.gr/wp-content/uploads/2024/10/Greece_DBP_2025_final-1.pdf", "checked": "2026-11-30" }
      ]
    },
    {
      "title": "여행자 보험",
      "description": "페리 지연, 의료 보장을 포함한 여행자 보험 가입을 권장합니다. 그리스는 의료비가 비싸므로 보험 가입이 필수입니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "그리스는 봄(4~6월)과 가을(9~10월)이 가장 여행하기 좋은 시기입니다. 날씨가 온화하고 관광객이 상대적으로 적습니다. 여름(7~8월)은 매우 덥지만 해변과 섬 여행에 최적이며, 겨울(12~2월)은 비가 많지만 아테네 등 도시 관광에는 적합합니다."
    }
  ],
  "visa": [
    {
      "title": "무비자 입국",
      "description": "한국인은 솅겐 지역(그리스 포함)에서 180일 중 최대 90일간 무비자로 머물 수 있습니다. 여권은 솅겐 지역을 떠나는 날 기준으로 3개월 이상 남아 있어야 하고, 발급일이 10년 이내여야 합니다. 입국 심사에서 귀국 또는 다음 목적지 항공권을 요구받을 수 있으니 준비하시기 바랍니다."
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
      "name": "Athens",
      "nameKo": "아테네"
    },
    {
      "name": "Santorini",
      "nameKo": "산토리니"
    },
    {
      "name": "Mykonos",
      "nameKo": "미코노스"
    }
  ],
  "phraseSet": "greek",
  "profile": {
    "capitalKo": "아테네",
    "region": "Europe · Southern Europe",
    "regionKo": "유럽 · 남유럽",
    "population": 10400000,
    "languagesKo": [
      "그리스어"
    ],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
