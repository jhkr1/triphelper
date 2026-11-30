// spain 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "spain",
  "countryCode": "es",
  "isoNumeric": 724,
  "center": {
    "lat": 40.42,
    "lng": -3.7
  },
  "name": "스페인",
  "nameEn": "Spain",
  "keywords": [
    "스페인",
    "spain",
    "barcelona",
    "madrid"
  ],
  "flag": "🇪🇸",
  "languageCode": "es-ES",
  "summary": "정열과 예술이 살아 있는 스페인을 즐겁게 여행하기 위한 체크리스트.",
  "currency": {
    "code": "EUR",
    "name": "유로",
    "symbol": "€"
  },
  "manners": [
    {
      "title": "팁 문화",
      "description": "스페인에서는 팁이 필수는 아니며, 서비스 요금이 이미 계산서에 포함되어 있는 경우가 많습니다. 레스토랑에서는 서비스에 만족했다면 소액의 팁(1~2유로)을 남기는 것이 일반적입니다. 카페나 바에서는 잔돈을 남기거나 음료 한 잔당 1유로 미만의 팁을 주는 경우가 많습니다. 택시는 요금 반올림 또는 짧은 거리면 1유로 추가가 일반적이며, 호텔 벨보이에게는 가방당 1유로, 하우스키핑에는 하루 1유로 정도가 일반적입니다."
    },
    {
      "title": "소매치기 주의",
      "description": "바르셀로나 등 도심에서는 소매치기 예방을 위해 가방을 앞으로 메는 것이 좋습니다. 특히 관광지와 대중교통에서는 더욱 주의가 필요합니다."
    },
    {
      "title": "성당/건축물 방문",
      "description": "성당/가우디 건축물 방문 시 민소매, 짧은 하의는 제한될 수 있습니다. 얇은 가디건이나 스카프를 준비하는 것이 좋습니다."
    },
    {
      "title": "식당 이용",
      "description": "식당에서 생수는 보통 유료입니다. 스페인은 법으로 식당과 바에서 수돗물을 무료로 제공하도록 하고 있으니, 원하면 수돗물(agua del grifo)을 요청하시기 바랍니다."
    },
    {
      "title": "식사 시간",
      "description": "저녁 식사는 늦게 시작하므로(보통 오후 8시 이후), 인기 맛집은 사전 예약이 안전합니다. 점심은 오후 2시경에 시작됩니다."
    },
    {
      "title": "화장실 이용",
      "description": "스페인은 거리 공중화장실이 많지 않고 지하철역에도 화장실이 거의 없습니다. 카페, 백화점, 쇼핑몰 화장실을 이용하는 경우가 많으며, 카페 화장실은 음료 등을 주문한 손님용인 경우가 많습니다."
    }
  ],
  "souvenirs": [
    {
      "title": "식품 기념품",
      "description": "엑스트라 버진 올리브오일, 투론(Turrón), 사프란 등이 인기 기념품입니다. 하몬, 이베리코 살라미 등 육가공품은 한국 입국 시 휴대 반입이 금지되어 과태료가 부과될 수 있으니 현지에서 즐기시기 바랍니다."
    },
    {
      "title": "플라멩코 소품",
      "description": "카스타네츠, 손부채, 드레스 액세서리 등 플라멩코 관련 소품들이 인기입니다. 안달루시아 지역에서 구매할 수 있습니다."
    },
    {
      "title": "전통 공예품",
      "description": "스페인 세라믹, 금·은실을 상감한 톨레도 다마스키나도 공예품, 마요리카 진주 등 전통 공예품이 좋은 선물이 됩니다. 각 지역별 특색 있는 공예품을 만나볼 수 있습니다."
    },
    {
      "title": "지역 와인",
      "description": "리오하, 카바 스파클링 와인 등 지역별 특산 와인들이 인기입니다. 스페인은 세계적인 와인 생산국으로 다양한 와인을 구매할 수 있습니다."
    },
    {
      "title": "면세점 상품",
      "description": "마르케스 데 리스칼 와인, 로에베 향수 등이 면세점에서 인기입니다. 공항 면세점에서 구매하면 더 저렴하게 살 수 있습니다."
    }
  ],
  "market": [
    {
      "title": "Mercadona 추천템",
      "description": "토르티야, 감바스 알 아히요 밀키트, 호르차타 등이 Mercadona 슈퍼마켓에서 인기입니다. 스페인의 대표적인 식재료들을 저렴하게 구매할 수 있습니다."
    },
    {
      "title": "El Corte Inglés Gourmet",
      "description": "트러플 소금, 잼 등이 El Corte Inglés Gourmet 코너에서 구매 가능합니다. 고급 식재료들을 만나볼 수 있습니다."
    },
    {
      "title": "약국 상비약",
      "description": "Almax(제산제), 이부프로펜·파라세타몰 진통제, 애프터선 젤 등은 약국에서 처방전 없이 구매할 수 있습니다. 진통제 놀로틸(Nolotil)은 스페인에서 처방전이 필요한 약이며, 부작용 위험 때문에 외국인 여행자에게는 권장되지 않습니다."
    },
    {
      "title": "요리 재료",
      "description": "빠에야 키트, 사프란, 훈제 파프리카 가루(피멘톤) 등이 좋은 선물이 됩니다. 스페인 요리를 집에서 재현할 수 있는 재료들을 구매할 수 있습니다."
    },
    {
      "title": "현지 브랜드",
      "description": "현지 초콜릿 브랜드 Valor 핫초콜릿 믹스 등이 인기입니다. 스페인의 전통 과자와 초콜릿을 만나볼 수 있습니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "스페인은 콘센트 타입 C/F (230V, 50Hz)를 사용합니다. 유럽식 플러그가 필요하며, 대부분의 현대 전자제품이 110V~240V를 지원하므로 전압 변환기는 필요 없을 수 있습니다. 여행 전 기기의 전압 지원 범위를 확인하시기 바랍니다."
    },
    {
      "title": "교통 예약",
      "description": "Renfe 열차 예약 앱과 모바일 탑승권을 저장하는 것이 좋습니다. 온라인으로 미리 예약하면 할인을 받을 수 있습니다."
    },
    {
      "title": "교통카드",
      "description": "바르셀로나에서는 1인용 10회권 T-Casual(T-Mobilitat 카드에 충전)을 사용하거나 지하철에서 비접촉 신용카드로 바로 결제할 수 있습니다. 공항 노선(L9 Sud)은 별도 요금입니다. 마드리드 지하철은 2026년 6월부터 모든 역 개찰구에서 비접촉 신용카드·스마트폰 결제가 가능하며, 교통카드(Tarjeta Multi)도 사용할 수 있습니다. 탑승 시 반드시 개찰기에 태그해야 하며, 태그하지 않으면 벌금이 부과됩니다. 요금은 변동될 수 있으니 출발 전 공식 사이트에서 확인하세요."
    },
    {
      "title": "인터넷 연결",
      "description": "Orange/Movistar eSIM 또는 Holafly 유럽 무제한 데이터를 사전 구매하는 것이 좋습니다. 유럽 여러 국가를 여행할 계획이라면 Holafly가 유리합니다."
    },
    {
      "title": "유럽 eSIM",
      "link": "https://link.coupang.com/a/c5Smk3",
      "iframe": "<iframe src=\"https://coupa.ng/ckJrKH\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "관광지 예약",
      "description": "도심 관광지 예약은 온라인 선결제로 대기 시간을 절약할 수 있습니다. 특히 인기 관광지는 미리 예약하는 것이 필수입니다."
    },
    {
      "title": "여행자 보험",
      "description": "도난 및 의료 커버를 포함한 여행자 보험 가입을 권장합니다. 스페인은 소매치기가 빈번하므로 보험 가입이 중요합니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "스페인은 봄(4~6월)과 가을(9~10월)이 가장 여행하기 좋은 시기입니다. 날씨가 온화하고 관광객이 상대적으로 적습니다. 여름(7~8월)은 매우 덥지만 해변 지역을 즐기기에 좋고, 겨울(12~2월)은 남부 지역이 온화하여 여행하기 좋습니다."
    }
  ],
  "visa": [
    {
      "title": "무비자 입국",
      "description": "한국인은 스페인을 포함한 솅겐 지역에서 180일 중 최대 90일까지 비자 없이 체류할 수 있습니다. 여권은 솅겐 지역 출국 예정일 기준 3개월 이상 유효해야 하며, 발급일이 10년 이내여야 합니다. 입국 심사 시 귀국(또는 제3국행) 항공권, 숙소, 체류 경비를 증명할 자료를 요구받을 수 있습니다."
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
      "name": "Madrid",
      "nameKo": "마드리드"
    },
    {
      "name": "Barcelona",
      "nameKo": "바르셀로나"
    },
    {
      "name": "Seville",
      "nameKo": "세비야"
    }
  ],
  "phraseSet": "spanish",
  "profile": {
    "capitalKo": "마드리드",
    "region": "Europe · Southern Europe",
    "regionKo": "유럽 · 남유럽",
    "population": 48600000,
    "languagesKo": [
      "스페인어"
    ],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
