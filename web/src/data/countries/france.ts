// france 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "france",
  "countryCode": "fr",
  "isoNumeric": 250,
  "center": {
    "lat": 46.8,
    "lng": 2.35
  },
  "name": "프랑스",
  "nameEn": "France",
  "keywords": [
    "프랑스",
    "france",
    "파리",
    "paris"
  ],
  "flag": "🇫🇷",
  "languageCode": "fr-FR",
  "summary": "예술과 미식의 나라 프랑스를 여유 있게 즐기기 위한 실용 정보.",
  "currency": {
    "code": "EUR",
    "name": "유로",
    "symbol": "€"
  },
  "manners": [
    {
      "title": "팁 문화",
      "description": "프랑스에서는 팁이 의무는 아니며, 서비스 요금이 이미 계산서에 포함되어 있는 경우가 많습니다. 영수증에 'service compris' 또는 'service inclus'가 표시되어 있으면 추가 팁이 필요 없습니다. 서비스에 만족했다면 총 금액의 5~10% 정도를 팁으로 남길 수 있습니다. 호텔 벨보이에게는 가방당 1유로, 하우스키핑에는 하루 1~2유로, 택시는 요금 반올림 또는 짧은 거리면 1유로 추가가 일반적입니다."
    },
    {
      "title": "인사 예절",
      "description": "상점에 들어갈 때 직원과 인사할 때 반드시 'Bonjour'라고 먼저 인사하는 것이 중요합니다. 나갈 때는 'Au revoir'라고 인사하는 것이 예의입니다."
    },
    {
      "title": "대중교통 이용",
      "description": "대중교통에서 검표가 수시로 이루어지니 티켓을 꼭 소지하세요. 무임승차 시 높은 벌금이 부과되므로 주의가 필요합니다."
    },
    {
      "title": "사진 촬영 규칙",
      "description": "박물관 및 성당 내부는 플래시 촬영이 금지되어 있으며, 일부 장소는 사진 촬영이 완전히 금지됩니다. 안내 표지판을 확인하시기 바랍니다."
    },
    {
      "title": "공공장소 예의",
      "description": "공공장소에서 큰 소리로 통화하거나 소리지르는 것을 삼가세요. 프랑스인들은 조용한 대화를 선호합니다."
    },
    {
      "title": "화장실 이용",
      "description": "파리의 거리 공중화장실(사니세트)과 공원 화장실은 대부분 무료입니다. 다만 지하철역에는 화장실이 거의 없고, 대형 기차역 화장실은 유료인 경우가 많습니다. 카페나 레스토랑 화장실은 손님용이므로 음료 등을 주문한 뒤 이용하는 것이 일반적입니다."
    }
  ],
  "souvenirs": [
    {
      "title": "과자 및 식품",
      "description": "라뒤레 마카롱, 본 마망(Bonne Maman) 비스킷·잼, 마들렌, 게랑드 소금 등이 인기 기념품입니다. 단, 카망베르 등 치즈는 한국 입국 시 휴대 반입이 금지된 유제품이니 현지에서 즐기시기 바랍니다."
    },
    {
      "title": "향수 및 화장품",
      "description": "그라스 향수, 디퓨저, 니치 향수 브랜드 샘플 세트 등이 인기입니다. 프랑스는 향수의 본고장으로 다양한 고급 향수를 만나볼 수 있습니다."
    },
    {
      "title": "디자인 소품",
      "description": "에펠탑 및 루브르 관련 디자인 소품들이 좋은 선물이 됩니다. 파리의 대표적인 랜드마크를 모티브로 한 다양한 상품들이 있습니다."
    },
    {
      "title": "기념품",
      "description": "프랑스산 에코백, 파리 일러스트 엽서 등이 인기입니다. 실용적이면서도 파리의 분위기를 담은 기념품들을 구매할 수 있습니다."
    },
    {
      "title": "면세점 상품",
      "description": "고급 와인, 디올/샤넬 향수 한정판 등이 면세점에서 인기입니다. 공항 면세점에서 구매하면 더 저렴하게 살 수 있습니다."
    }
  ],
  "market": [
    {
      "title": "슈퍼마켓 추천템",
      "description": "에쉬레 버터, 보르디에 버터, 마들렌 등이 프랑스 슈퍼마켓에서 인기입니다. 프랑스의 고급 식재료들을 저렴하게 구매할 수 있습니다."
    },
    {
      "title": "약국 베스트셀러",
      "description": "비오더마 클렌징워터, 눅스 오일, 아벤느 저자극 라인 등이 약국에서 인기입니다. 프랑스 약국은 화장품도 함께 판매하는 경우가 많습니다."
    },
    {
      "title": "약국 상비약",
      "description": "감기약, 진통제, 파스 등 일반의약품은 초록색 십자가 간판의 약국(pharmacie)에서만 살 수 있습니다. 증상을 설명하면 약사가 처방전 없이 살 수 있는 제품을 추천해 줍니다."
    },
    {
      "title": "미식 선물용 식료품",
      "description": "와인, 잼, 초콜릿, 디종 머스터드 등이 좋은 미식 선물이 됩니다. 햄·소시지 같은 육가공품과 치즈 등 유제품은 한국 입국 시 휴대 반입이 금지되어 과태료가 부과될 수 있으니 현지에서 즐기시기 바랍니다."
    },
    {
      "title": "슈퍼마켓 과자",
      "description": "모노프리(Monoprix), 까르푸 등 슈퍼마켓에서 비스킷, 마들렌, 잼 같은 프랑스 과자를 저렴하게 살 수 있습니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "프랑스는 콘센트 타입 C/E (230V, 50Hz)를 사용합니다. 유럽식 플러그가 필요하며, 대부분의 현대 전자제품이 110V~240V를 지원하므로 전압 변환기는 필요 없을 수 있습니다. 여행 전 기기의 전압 지원 범위를 확인하시기 바랍니다."
    },
    {
      "title": "인터넷 연결",
      "description": "eSIM을 사전 구매하거나, 현지 통신사 선불 유심(Orange, SFR)을 사전 구매하는 것이 좋습니다. 공항에서도 구매 가능하지만 온라인으로 미리 구매하면 더 저렴합니다."
    },
    {
      "title": "유럽 eSIM",
      "link": "https://link.coupang.com/a/c5Smk3",
      "iframe": "<iframe src=\"https://coupa.ng/ckJrKH\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "교통카드",
      "description": "파리에서는 종이 티켓이 단계적으로 폐지되어 Navigo Easy 카드나 스마트폰에 승차권을 충전해 사용합니다. 지하철, 버스, 트램, RER에서 사용할 수 있으며, 탑승 시 반드시 개찰기에 태그해야 합니다. 태그하지 않으면 무임승차로 간주되어 높은 벌금이 부과됩니다. 신용카드 비접촉 결제는 일부 노선부터 단계적으로 도입되고 있습니다."
    },
    {
      "title": "보안 용품",
      "description": "금고가 없는 숙소는 휴대용 와이어록, 여행용 자물쇠를 준비하는 것이 좋습니다. 특히 저가 숙소나 공유 숙소에서는 필수입니다."
    },
    {
      "title": "여행자 보험",
      "description": "소지품 분실, 의료 커버를 포함한 여행자 보험 가입을 권장합니다. 프랑스는 의료비가 비싸므로 보험 가입이 필수입니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "프랑스는 봄(4~6월)과 가을(9~10월)이 가장 여행하기 좋은 시기입니다. 날씨가 온화하고 관광객이 상대적으로 적습니다. 여름(7~8월)은 성수기로 관광객이 많고 비싸지만, 날씨가 좋아 야외 활동에 적합합니다. 겨울(12~2월)은 추우나 크리스마스 마켓과 스키를 즐기기에 좋습니다."
    }
  ],
  "visa": [
    {
      "title": "무비자 입국",
      "description": "한국인은 프랑스를 포함한 솅겐 지역에서 180일 중 최대 90일까지 비자 없이 체류할 수 있습니다. 여권은 솅겐 지역 출국 예정일 기준 3개월 이상 유효해야 하며, 발급일이 10년 이내여야 합니다. 입국 심사 시 귀국(또는 제3국행) 항공권, 숙소, 체류 경비를 증명할 자료를 요구받을 수 있습니다."
    },
    {
      "title": "입국 시 필요 서류",
      "description": "유효한 여권, 귀국(또는 제3국행) 항공권, 숙소 예약 확인서, 체류 경비를 증명할 자료를 준비하시기 바랍니다. 여행자 보험은 무비자 입국의 필수 서류는 아니지만 가입을 권장합니다. 입국 심사 시 여행 목적과 체류 기간을 물어볼 수 있습니다."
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
      "name": "Paris",
      "nameKo": "파리"
    },
    {
      "name": "Nice",
      "nameKo": "니스"
    },
    {
      "name": "Lyon",
      "nameKo": "리옹"
    }
  ],
  "phraseSet": "french",
  "profile": {
    "capitalKo": "파리",
    "region": "Europe · Western Europe",
    "regionKo": "유럽 · 서유럽",
    "population": 68000000,
    "languagesKo": [
      "프랑스어"
    ],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
