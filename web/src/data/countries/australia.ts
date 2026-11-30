// australia 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "australia",
  "countryCode": "au",
  "isoNumeric": 36,
  "center": {
    "lat": -25.5,
    "lng": 134
  },
  "name": "호주",
  "nameEn": "Australia",
  "keywords": [
    "호주",
    "오스트레일리아",
    "australia",
    "시드니",
    "sydney",
    "멜버른",
    "melbourne",
    "브리즈번",
    "brisbane"
  ],
  "flag": "🇦🇺",
  "languageCode": "en-AU",
  "summary": "다양한 자연 경관과 현대적인 도시를 갖춘 호주 여행 가이드.",
  "currency": {
    "code": "AUD",
    "name": "호주 달러",
    "symbol": "A$"
  },
  "manners": [
    {
      "title": "팁 문화",
      "description": "호주에서는 팁 문화가 일반적이지 않습니다. 레스토랑에서 서비스에 만족했다면 10% 정도의 팁을 남길 수 있지만, 필수는 아닙니다. 택시에서는 반올림 정도로 충분합니다. 호텔 벨보이에게는 가방당 AU$1~2 정도의 팁을 주는 경우가 있습니다."
    },
    {
      "title": "인사 예절",
      "description": "호주인들은 캐주얼하고 친근한 인사를 선호합니다. 'G'day' (안녕)나 'How are you?' 같은 캐주얼한 인사가 일반적이며, 악수나 포옹도 자연스럽게 받아들입니다."
    },
    {
      "title": "공공장소 예의",
      "description": "호주에서는 공공장소에서 큰 소리로 통화하는 것을 피하는 것이 좋습니다. 대중교통에서는 조용히 하는 것이 예의이며, 특히 아침 출퇴근 시간대에는 더욱 조용히 해야 합니다."
    },
    {
      "title": "환경 보호",
      "description": "호주는 환경 보호에 매우 민감합니다. 쓰레기를 함부로 버리지 말고, 해변과 공원에서는 특히 깨끗하게 유지하는 것이 중요합니다. 일회용 플라스틱 사용을 최소화하는 것이 좋습니다."
    },
    {
      "title": "야생동물",
      "description": "호주에는 독특한 야생동물이 많습니다. 동물에게 먹이를 주지 말고, 안전 거리를 유지하는 것이 중요합니다. 특히 캥거루나 코알라 같은 동물을 만날 때는 주의가 필요합니다."
    },
    {
      "title": "화장실 이용",
      "description": "호주의 공중화장실은 대부분 무료이며 깨끗합니다. 쇼핑몰, 공원, 해변 등에서 쉽게 찾을 수 있습니다. 휴지는 변기에 버리는 것이 일반적입니다."
    }
  ],
  "souvenirs": [
    {
      "title": "울 제품",
      "description": "호주산 양모(울) 제품이 인기입니다. 울 스웨터, 담요, 부츠 등 다양한 울 제품을 구매할 수 있습니다. 특히 메리노 울 제품이 고품질로 유명합니다."
    },
    {
      "title": "오팔",
      "description": "호주는 세계 최대의 오팔 생산국입니다. 오팔 보석, 장신구 등이 좋은 기념품이 됩니다. 정품 인증서와 함께 구매하는 것이 좋습니다."
    },
    {
      "title": "티트리 오일",
      "description": "호주 원산지의 티트리 오일이 인기입니다. 항균 효과가 뛰어나며, 다양한 스킨케어 제품으로 구매할 수 있습니다."
    },
    {
      "title": "베지마이트",
      "description": "호주의 대표적인 식품인 베지마이트가 좋은 선물이 됩니다. 토스트에 발라 먹는 발효 식품으로, 호주인들이 즐겨 먹는 전통 음식입니다."
    },
    {
      "title": "와인",
      "description": "호주는 세계적인 와인 생산국입니다. 바롱가, 헌터 밸리, 마가렛 리버 등 주요 와인 산지의 와인이 인기입니다."
    }
  ],
  "market": [
    {
      "title": "대형마트 추천템",
      "description": "Woolworths, Coles 등 대형마트에서 베지마이트, 티모탐 쿠키, 호주산 꿀, 와인 등을 구매할 수 있습니다. PB 제품도 가성비가 좋습니다."
    },
    {
      "title": "약국 상비약",
      "description": "Chemist Warehouse, Priceline 등 약국에서 일반의약품을 구매할 수 있습니다. 처방전 없이 구매 가능한 제품들이 많습니다."
    },
    {
      "title": "편의점 상품",
      "description": "7-Eleven, BP Connect 등 편의점에서 간단한 식품과 음료를 구매할 수 있습니다. 24시간 운영되는 편의점이 많습니다."
    },
    {
      "title": "면세점 상품",
      "description": "공항 면세점에서 호주산 와인, 울 제품, 오팔 등을 구매할 수 있습니다. 면세 혜택을 받을 수 있어 가격이 저렴합니다."
    },
    {
      "title": "시장 상품",
      "description": "퀸즈 빅토리아 마켓(멜버른), 파디스 마켓(시드니) 등 지역 시장에서 신선한 과일, 채소, 해산물 등을 구매할 수 있습니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "호주는 콘센트 타입 I(230V, 50Hz)를 사용합니다. 한국 플러그는 맞지 않으니 타입 I 어댑터(멀티 어댑터)를 챙기시기 바랍니다. 한국 기기는 대부분 220V용이라 변압기는 필요 없습니다."
    },
    {
      "title": "교통카드",
      "description": "시드니(Opal)와 멜버른(myki) 모두 교통카드를 따로 사지 않아도 비접촉 신용카드나 휴대폰 간편결제를 단말기에 대면 성인 요금으로 탈 수 있습니다. 교통카드는 편의점이나 역에서 구매·충전할 수 있습니다."
    },
    {
      "title": "인터넷 연결",
      "description": "호주 eSIM을 사전 구매하거나, 공항에서 현지 SIM을 구매할 수 있습니다. Telstra, Optus, Vodafone 등 주요 통신사가 있으며, 공항에서 바로 구매 가능합니다."
    },
    {
      "title": "현금 준비",
      "description": "호주는 카드 결제가 일반적이지만, 소액 현금이 필요할 수 있습니다. 편의점 ATM 위치를 확인하거나, 공항에서 환전하는 것이 좋습니다."
    },
    {
      "title": "여행자 보험",
      "description": "의료비, 도난, 여행 지연 등을 보장하는 여행자 보험 가입을 권장합니다. 호주는 의료비가 비싸므로 보험 가입이 필수입니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "호주는 계절이 반대이므로, 한국의 겨울(호주의 여름, 12월~2월)이 가장 여행하기 좋은 시기입니다. 날씨가 따뜻하고 해변을 즐기기에 좋습니다. 가을(3월~5월)과 봄(9월~11월)도 날씨가 좋아 여행하기 적합합니다."
    }
  ],
  "visa": [
    {
      "title": "ETA 필요",
      "description": "한국인은 호주 입국 전에 전자여행허가 ETA(subclass 601)를 받아야 합니다. 'Australian ETA' 공식 앱으로만 신청할 수 있으며, 약 20호주달러의 서비스 수수료가 있습니다. 승인 후 12개월 동안 여러 번 입국할 수 있고, 한 번 입국할 때마다 최대 3개월까지 머물 수 있습니다. 보통 당일 안에 승인되지만 여유 있게 신청하시기 바랍니다. 수수료는 바뀔 수 있으니 출발 전 공식 사이트에서 확인하세요.",
      "sources": [
        { "url": "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601", "checked": "2026-11-30" }
      ]
    }
  ],
  "cities": [
    {
      "name": "Sydney",
      "nameKo": "시드니"
    },
    {
      "name": "Melbourne",
      "nameKo": "멜버른"
    },
    {
      "name": "Brisbane",
      "nameKo": "브리즈번"
    }
  ],
  "phraseSet": "english",
  "profile": {
    "capitalKo": "캔버라",
    "region": "Oceania · Australia and New Zealand",
    "regionKo": "오세아니아 · 호주/뉴질랜드",
    "population": 27500000,
    "languagesKo": [
      "영어"
    ],
    "drivingSide": "left"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
