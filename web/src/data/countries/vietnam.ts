// vietnam 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "vietnam",
  "countryCode": "vn",
  "isoNumeric": 704,
  "center": {
    "lat": 16.5,
    "lng": 106
  },
  "name": "베트남",
  "nameEn": "Vietnam",
  "keywords": [
    "베트남",
    "vietnam",
    "하노이",
    "hanoi",
    "호치민",
    "ho chi minh",
    "다낭",
    "da nang"
  ],
  "flag": "🇻🇳",
  "languageCode": "vi-VN",
  "summary": "풍부한 역사와 맛있는 음식이 있는 베트남 여행 가이드.",
  "currency": {
    "code": "VND",
    "name": "베트남 동",
    "symbol": "₫"
  },
  "manners": [
    {
      "title": "팁 문화",
      "description": "베트남에서는 팁 문화가 일반적이지 않지만, 서비스에 만족했다면 소액의 팁을 남기는 것이 좋습니다. 레스토랑에서는 5~10% 정도, 택시에서는 반올림 정도로 충분합니다. 호텔 벨보이에게는 가방당 20,000~50,000동 정도의 팁을 주는 것이 좋습니다."
    },
    {
      "title": "인사 예절",
      "description": "베트남인들은 전통적으로 두 손을 모아 인사하는 'Chào'를 사용합니다. 어른께는 존경을 표하며 인사하는 것이 중요하며, 일반적으로 미소와 함께 인사하는 것이 좋습니다."
    },
    {
      "title": "신발 착용",
      "description": "베트남에서는 집이나 사원에 들어갈 때 신발을 벗는 것이 일반적입니다. 신발을 벗는 곳에 신발을 정리해서 두는 것이 예의입니다."
    },
    {
      "title": "공공장소 예의",
      "description": "공공장소에서 큰 소리로 통화하는 것은 일반적이지만, 사원이나 박물관 등 조용한 장소에서는 조용히 하는 것이 예의입니다."
    },
    {
      "title": "사진 촬영",
      "description": "베트남인들은 사진 촬영에 친절하지만, 촬영 전 허락을 구하는 것이 좋습니다. 특히 사원이나 전통 건물을 촬영할 때는 주의가 필요합니다."
    },
    {
      "title": "화장실 이용",
      "description": "쇼핑몰, 카페, 식당 화장실은 대부분 무료이며, 일부 관광지와 공원의 공중화장실은 소액을 받습니다. 휴지가 없는 곳도 있으니 휴지를 챙기시는 것이 좋고, 사용한 휴지는 휴지통에 버리는 곳이 많습니다."
    },
    {
      "title": "전자담배 금지",
      "description": "베트남은 2025년 1월부터 전자담배와 궐련형 전자담배(가열담배)의 판매·수입·보관·운반·사용을 모두 금지했습니다. 2025년 12월 31일부터는 사용만 해도 300만~500만 동의 벌금과 기기 폐기 처분을 받을 수 있으니 가져가지 마시기 바랍니다.",
      "sources": [
        { "url": "https://www.who.int/vietnam/news/detail/30-11-2024-national-assembly-support-ministry-of-health-s-fight-to-protect-vietnamese-youth", "checked": "2026-11-30" },
        { "url": "https://hatinh.gov.vn/vi/bai-viet/phat-toi-10-trieu-dong-doi-voi-hanh-vi-chua-chap-nguoi-su-dung-thuoc-la-dien-tu", "checked": "2026-11-30" }
      ]
    }
  ],
  "souvenirs": [
    {
      "title": "아오자이",
      "description": "베트남의 전통 의상인 아오자이가 인기 기념품입니다. 다양한 색상과 디자인의 아오자이를 만나볼 수 있습니다."
    },
    {
      "title": "커피",
      "description": "베트남 커피는 세계적으로 유명합니다. 로부스타 원두, 커피 필터, 커피 캡슐 등 다양한 커피 제품이 인기입니다."
    },
    {
      "title": "라크 제품",
      "description": "베트남의 전통 공예인 라크(칠기) 제품이 좋은 선물이 됩니다. 접시, 그릇, 장식품 등 다양한 라크 제품을 구매할 수 있습니다."
    },
    {
      "title": "비단 제품",
      "description": "베트남 비단 스카프, 드레스, 가방 등이 인기입니다. 하노이와 호치민에서 다양한 비단 제품을 만나볼 수 있습니다."
    },
    {
      "title": "향료",
      "description": "베트남의 전통 향료가 좋은 선물이 됩니다. 다양한 향의 향료와 향초를 구매할 수 있습니다."
    }
  ],
  "market": [
    {
      "title": "마트 추천템",
      "description": "WinMart(옛 VinMart), Co.opmart 등 대형 마트에서 커피, 향료, 라크 제품 등을 저렴하게 구매할 수 있습니다."
    },
    {
      "title": "약국 상비약",
      "description": "베트남 약국에서 구매 가능한 일반의약품들이 있습니다. 처방전 없이 구매 가능한 제품들을 찾을 수 있습니다."
    },
    {
      "title": "현지 과일",
      "description": "시장에서 구매하는 신선한 열대 과일이 인기입니다. 용과, 람부탄, 망고스틴 등 베트남의 다양한 과일을 만나볼 수 있습니다."
    },
    {
      "title": "편의점 상품",
      "description": "Circle K, GS25 등 편의점에서 간단한 식품과 음료를 구매할 수 있습니다. 24시간 운영되는 편의점이 많습니다."
    },
    {
      "title": "시장 상품",
      "description": "지역 시장에서 구매하는 신선한 해산물, 과일, 채소 등이 좋습니다. 베트남의 다양한 식재료를 구매할 수 있습니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "베트남은 콘센트 타입 A/C (220V, 50Hz)를 사용합니다. 미국식 또는 유럽식 플러그가 필요하며, 대부분의 현대 전자제품이 110V~240V를 지원하므로 전압 변환기는 필요 없을 수 있습니다. 여행 전 기기의 전압 지원 범위를 확인하시기 바랍니다."
    },
    {
      "title": "대중교통",
      "description": "호치민에는 2024년 12월 개통한 메트로 1호선이, 하노이에는 도시철도 2A·3호선이 운행합니다. 시내버스는 대부분 현금으로 탈 수 있으며, 여행자는 Grab, Xanh SM 등 차량 호출 앱을 많이 이용합니다."
    },
    {
      "title": "인터넷 연결",
      "description": "베트남 eSIM을 사전 구매하거나, 공항에서 현지 SIM을 구매할 수 있습니다. Viettel, Vinaphone 등 주요 통신사가 있으며, 공항에서 바로 구매 가능합니다."
    },
    {
      "title": "베트남 eSIM",
      "link": "https://link.coupang.com/a/c5Sgws",
      "iframe": "<iframe src=\"https://coupa.ng/ckJrye\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "현금 준비",
      "description": "베트남은 아직도 현금 중심 사회이므로 소액 현금이 필요합니다. 편의점 ATM 위치를 확인하거나, 공항에서 환전하는 것이 좋습니다."
    },
    {
      "title": "여행자 보험",
      "description": "의료비, 도난, 여행 지연 등을 보장하는 여행자 보험 가입을 권장합니다. 베트남은 의료비가 합리적이지만 보험 가입이 안전합니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "베트남은 남북으로 길어 지역마다 날씨가 다릅니다. 하노이 등 북부는 10월~4월이 선선하고(12월~2월은 쌀쌀함), 다낭 등 중부는 2월~8월이 맑은 편이며 9월~12월은 비와 태풍이 잦습니다. 호치민 등 남부는 12월~4월 건기가 여행하기 좋습니다."
    }
  ],
  "visa": [
    {
      "title": "무비자 입국",
      "description": "한국인은 입국일로부터 최대 45일간 무비자로 체류할 수 있습니다. 여권 유효기간이 6개월 이상 남아 있어야 하며, 귀국 또는 제3국행 항공권을 요구받을 수 있습니다. 45일을 넘게 체류하려면 베트남 출입국관리국 공식 사이트(evisa.gov.vn)에서 최대 90일 전자비자를 미리 신청해야 합니다. 비자 수수료는 바뀔 수 있으니 출발 전 공식 사이트에서 확인하세요.",
      "sources": [
        { "url": "https://mofa.gov.vn/tin-chi-tiet/chi-tiet/viet-nam-39-s-visa-exemption-list-57163-172.html", "checked": "2026-11-30" }
      ]
    }
  ],
  "cities": [
    {
      "name": "Hanoi",
      "nameKo": "하노이"
    },
    {
      "name": "Ho Chi Minh City",
      "nameKo": "호치민"
    },
    {
      "name": "Da Nang",
      "nameKo": "다낭"
    }
  ],
  "phraseSet": "vietnamese",
  "profile": {
    "capitalKo": "하노이",
    "region": "Asia · South-Eastern Asia",
    "regionKo": "아시아 · 동남아시아",
    "population": 100300000,
    "languagesKo": [
      "베트남어"
    ],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
