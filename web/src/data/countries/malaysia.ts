// malaysia 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "malaysia",
  "countryCode": "my",
  "isoNumeric": 458,
  "center": {
    "lat": 4.2,
    "lng": 102
  },
  "name": "말레이시아",
  "nameEn": "Malaysia",
  "keywords": [
    "말레이시아",
    "malaysia",
    "쿠알라룸푸르",
    "kuala lumpur",
    "펜앙",
    "penang"
  ],
  "flag": "🇲🇾",
  "languageCode": "en-MY",
  "summary": "다채로운 문화와 맛있는 음식이 있는 말레이시아 여행 가이드.",
  "currency": {
    "code": "MYR",
    "name": "말레이시아 링깃",
    "symbol": "RM"
  },
  "manners": [
    {
      "title": "종교적 예의",
      "description": "말레이시아는 이슬람을 국교로 가진 다종교 국가입니다. 모스크 방문 시 적절한 복장을 하고, 라마단 기간에는 공공장소에서 식사나 음주를 하는 것을 문화적 배려 차원에서 피하는 것이 좋습니다. 특히 여성은 모스크 방문 시 머리와 어깨를 가리는 스카프를 준비하는 것이 좋습니다."
    },
    {
      "title": "팁 문화",
      "description": "말레이시아에서는 팁 문화가 일반적이지 않지만, 서비스가 좋았으면 소액의 팁을 남기는 것이 좋습니다. 레스토랑에서는 5~10% 정도, 택시에서는 반올림 정도로 충분합니다. 호텔 벨보이에게는 가방당 5~10 링깃 정도의 팁을 주는 것이 좋습니다."
    },
    {
      "title": "인사 예절",
      "description": "말레이시아인들은 전통적으로 '살람' (Salam) 인사를 사용합니다. 악수를 할 때는 오른손을 사용하며, 어른께는 존경을 표하며 인사하는 것이 중요합니다."
    },
    {
      "title": "신발 착용",
      "description": "말레이시아에서는 모스크나 집에 들어갈 때 신발을 벗는 것이 일반적입니다. 신발을 벗는 곳에 신발을 정리해서 두는 것이 예의입니다."
    },
    {
      "title": "사진 촬영",
      "description": "말레이시아인들은 사진 촬영에 친절하지만, 촬영 전 허락을 구하는 것이 좋습니다. 특히 모스크나 전통 건물을 촬영할 때는 주의가 필요합니다."
    },
    {
      "title": "화장실 이용",
      "description": "쇼핑몰 화장실은 대부분 무료이며, 일부 공중화장실은 소액을 받습니다. 쪼그려 앉는 화변기나 휴지 대신 물 호스가 있는 화장실도 있으니 휴지를 챙기시는 것이 좋습니다."
    }
  ],
  "souvenirs": [
    {
      "title": "말레이시아 향료",
      "description": "말레이시아 향료, 코코넛 오일, 팜 오일 등이 인기 기념품입니다. 특히 페낭의 향료와 코코넛 제품이 유명합니다."
    },
    {
      "title": "바틱 (Batik)",
      "description": "말레이시아의 전통 직물인 바틱이 인기입니다. 바틱 원단, 의류, 액세서리 등 다양한 바틱 제품을 구매할 수 있습니다."
    },
    {
      "title": "말레이시아 커피",
      "description": "말레이시아 전통 커피인 '커피 오' (Kopi O)와 화이트 커피가 인기입니다. 특히 페낭과 말라카 지역의 커피가 유명합니다."
    },
    {
      "title": "말레이시아 과자",
      "description": "말레이시아 전통 과자와 쿠키가 좋은 선물이 됩니다. 코코넛 과자, 팜 설탕 과자 등 다양한 과자를 구매할 수 있습니다."
    },
    {
      "title": "말레이시아 향신료",
      "description": "말레이시아 전통 향신료 세트가 인기입니다. 커리 파우더와 렌당·락사용 양념 페이스트(렘파, rempah) 등 다양한 향신료를 구매할 수 있습니다."
    }
  ],
  "market": [
    {
      "title": "마트 추천템",
      "description": "Lotus's(옛 Tesco), AEON, Mydin 등 대형 마트에서 말레이시아 과자, 커피, 향신료 등을 저렴하게 구매할 수 있습니다."
    },
    {
      "title": "약국 상비약",
      "description": "말레이시아 약국에서 구매 가능한 일반의약품들이 있습니다. 처방전 없이 구매 가능한 제품들을 찾을 수 있습니다."
    },
    {
      "title": "편의점 상품",
      "description": "7-Eleven 등 편의점에서 간단한 식품과 음료를 구매할 수 있습니다. 24시간 운영되는 편의점이 많습니다."
    },
    {
      "title": "시장 상품",
      "description": "지역 시장에서 구매하는 신선한 과일, 채소, 해산물 등이 좋습니다. 말레이시아의 다양한 식재료를 구매할 수 있습니다."
    },
    {
      "title": "면세점 상품",
      "description": "공항 면세점에서 말레이시아산 향료, 커피, 바틱 제품 등을 구매할 수 있습니다. 면세 혜택을 받을 수 있어 가격이 저렴합니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "말레이시아는 콘센트 타입 G (230V, 50Hz)를 사용합니다. 영국식 플러그가 필요하며, 대부분의 현대 전자제품이 110V~240V를 지원하므로 전압 변환기는 필요 없을 수 있습니다. 여행 전 기기의 전압 지원 범위를 확인하시기 바랍니다."
    },
    {
      "title": "교통카드",
      "description": "쿠알라룸푸르에서는 Touch 'n Go 카드를 구매하여 대중교통을 이용할 수 있습니다. 편의점이나 역에서 구매 및 충전할 수 있습니다."
    },
    {
      "title": "인터넷 연결",
      "description": "말레이시아 eSIM을 사전 구매하거나, 공항에서 현지 SIM을 구매할 수 있습니다. CelcomDigi(셀콤과 디지가 합병), Maxis(Hotlink), U Mobile 등 주요 통신사가 있으며, 공항에서 바로 구매 가능합니다."
    },
    {
      "title": "말레이시아 eSIM",
      "link": "https://link.coupang.com/a/c5TeYh",
      "iframe": "<iframe src=\"https://coupa.ng/ckJs5k\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "현금 준비",
      "description": "도시에서는 신용카드, 비접촉 결제, QR 결제가 널리 쓰이지만, 야시장·호커 노점·소규모 상점에서는 현금만 받는 경우가 있으니 소액 현금을 준비하시는 것이 좋습니다. 환전은 시내 환전소가 공항보다 환율이 좋은 편입니다."
    },
    {
      "title": "여행자 보험",
      "description": "의료비, 도난, 여행 지연 등을 보장하는 여행자 보험 가입을 권장합니다. 말레이시아는 의료비가 합리적이지만 보험 가입이 안전합니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "말레이시아는 연중 덥고 습하며 비가 자주 내립니다. 쿠알라룸푸르·페낭 등 서해안은 12월~2월과 6월~8월이 비교적 건조하고, 동해안과 그 앞바다 섬들은 11월~3월 몬순 기간에 비가 많아 일부 리조트가 문을 닫습니다."
    }
  ],
  "visa": [
    {
      "title": "무비자 입국",
      "description": "한국인은 관광 목적으로 최대 90일간 무비자 입국이 가능합니다. 여권 유효기간이 6개월 이상 남아 있어야 하며, 귀국 또는 제3국행 항공권이 필요합니다."
    },
    {
      "title": "MDAC 제출 필수",
      "description": "무비자로 입국하더라도 도착 전 3일 이내에 말레이시아 이민국 공식 사이트에서 디지털 입국카드(MDAC)를 제출해야 하며, 공항에서는 작성할 수 없습니다. 제출은 무료이고, MDAC를 제출한 한국인은 쿠알라룸푸르 공항 자동출입국심사대를 이용할 수 있습니다(첫 방문 시에는 일반 심사대를 이용해야 할 수 있습니다). 출발 전 공식 사이트에서 확인하세요."
    }
  ],
  "cities": [
    {
      "name": "Kuala Lumpur",
      "nameKo": "쿠알라룸푸르"
    },
    {
      "name": "Penang",
      "nameKo": "펜앙"
    }
  ],
  "phraseSet": "english",
  "profile": {
    "capitalKo": "쿠알라룸푸르",
    "region": "Asia · South-Eastern Asia",
    "regionKo": "아시아 · 동남아시아",
    "population": 34500000,
    "languagesKo": [
      "말레이어"
    ],
    "drivingSide": "left"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
