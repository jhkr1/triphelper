// austria 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "austria",
  "countryCode": "at",
  "isoNumeric": 40,
  "center": {
    "lat": 47.5,
    "lng": 14.5
  },
  "name": "오스트리아",
  "nameEn": "Austria",
  "keywords": [
    "오스트리아",
    "austria",
    "vienna",
    "salzburg"
  ],
  "flag": "🇦🇹",
  "languageCode": "de-AT",
  "summary": "음악과 자연이 어우러진 오스트리아 여행을 위한 준비 리스트.",
  "currency": {
    "code": "EUR",
    "name": "유로",
    "symbol": "€"
  },
  "manners": [
    {
      "title": "인사 예절",
      "description": "인사 시 악수하며 눈을 맞추고 'Grüß Gott' 인사를 사용하는 것이 좋습니다. 오스트리아의 전통적인 인사 방식입니다."
    },
    {
      "title": "팁 문화",
      "description": "오스트리아에서는 레스토랑 팁은 5~10% 정도, 카드 결제 시 금액을 말로 알려주는 것이 일반적입니다. 서비스가 좋았으면 추가 팁을 주는 것이 예의입니다. 택시는 요금 반올림 정도로 충분하며, 호텔 벨보이에게는 가방당 1~2유로, 하우스키핑에는 하루 1~2유로 정도가 일반적입니다."
    },
    {
      "title": "대중교통 이용",
      "description": "대중교통 검표가 엄격하니 탑승 전에 티켓을 찍으시기 바랍니다. 무임승차 시 높은 벌금이 부과되므로 주의가 필요합니다."
    },
    {
      "title": "콘서트/오페라 관람",
      "description": "콘서트나 오페라 관람 시 드레스 코드를 준수하시기 바랍니다. 일부 고급 공연장에서는 정장을 요구하기도 합니다."
    },
    {
      "title": "소음 주의",
      "description": "조용한 주거지역에서는 밤 10시 이후 소음을 줄이시기 바랍니다. 오스트리아인들은 조용한 주거 환경을 중요하게 생각합니다."
    },
    {
      "title": "화장실 이용",
      "description": "오스트리아의 공중화장실은 대부분 유료이며, 카페나 레스토랑의 화장실을 이용하려면 음료나 간단한 음식을 주문해야 하는 경우가 많습니다. 지하철역의 화장실도 보통 유료입니다."
    }
  ],
  "souvenirs": [
    {
      "title": "초콜릿 및 굿즈",
      "description": "모차르트 초콜릿, 사운드 오브 뮤직 굿즈 등이 인기 기념품입니다. 오스트리아의 대표적인 문화 상품을 만나볼 수 있습니다."
    },
    {
      "title": "전통 공예품",
      "description": "빈 포슬린, 크리스탈 스와로브스키 등이 인기입니다. 오스트리아의 전통 공예 기술을 만나볼 수 있습니다."
    },
    {
      "title": "식품",
      "description": "알프스 허브티, 빈의 커피 브랜드 율리우스 마이늘(Julius Meinl) 원두 등이 좋은 선물이 됩니다. 오스트리아의 대표적인 식품을 구매할 수 있습니다."
    },
    {
      "title": "주류",
      "description": "오스트리아 와인, 슈냅스 등이 인기입니다. 오스트리아의 대표적인 주류를 만나볼 수 있습니다."
    },
    {
      "title": "면세점 상품",
      "description": "바이오 히알루론 크림 등이 면세점에서 인기입니다. 공항 면세점에서 구매할 수 있습니다."
    }
  ],
  "market": [
    {
      "title": "마트 추천템",
      "description": "Spar Gourmet 등 마트의 알프스 꿀, 초콜릿, 허브티 등이 인기입니다. 소시지·햄 같은 육가공품은 한국 반입이 금지되어 적발 시 최대 약 1000만 원의 과태료가 부과될 수 있고, 치즈 등 유제품도 대부분 반입이 제한되니 현지에서 맛보시기 바랍니다. 출발 전 농림축산검역본부 누리집에서 확인하세요."
    },
    {
      "title": "Billa 마트",
      "description": "사워도우 브레드, 초콜릿 등이 Billa 마트에서 구매 가능합니다. 오스트리아의 대표적인 빵과 초콜릿을 만나볼 수 있습니다."
    },
    {
      "title": "약국 추천템",
      "description": "Em-eukal 캔디, Perskindol 젤 등이 약국에서 인기입니다. 처방전 없이 구매 가능한 일반의약품입니다."
    },
    {
      "title": "과자 및 초콜릿",
      "description": "Manner 웨하스, Zotter 초콜릿 등이 인기입니다. 오스트리아의 대표적인 과자와 초콜릿을 만나볼 수 있습니다."
    },
    {
      "title": "드럭스토어 상품",
      "description": "DM 드럭스토어 천연 화장품, 비타민 등이 인기입니다. 오스트리아의 대표적인 드럭스토어입니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "오스트리아는 콘센트 타입 C/F(230V, 50Hz)를 사용합니다. 한국과 같은 모양이라 한국 플러그를 그대로 쓸 수 있으며, 전압도 비슷해 별도의 어댑터나 변압기가 필요 없습니다."
    },
    {
      "title": "교통 예약",
      "description": "ÖBB 앱으로 열차 티켓과 자리를 예약하는 것이 좋습니다. 온라인으로 미리 예약하면 할인을 받을 수 있습니다."
    },
    {
      "title": "교통카드",
      "description": "빈에서는 Vienna City Card(24·48·72시간)나 일일 티켓을 구매할 수 있습니다. 지하철(U-Bahn), 트램, 버스에서 사용 가능하며, 종이 티켓은 탑승 전에 개찰기에 찍어야 합니다. 검표가 수시로 이루어지므로 티켓을 항상 소지해야 합니다."
    },
    {
      "title": "인터넷 연결",
      "description": "A1, Magenta eSIM/유심을 준비하는 것이 좋습니다. 공항에서도 구매 가능하지만 온라인으로 미리 구매하면 더 저렴합니다."
    },
    {
      "title": "유럽 eSIM",
      "link": "https://link.coupang.com/a/c5Smk3",
      "iframe": "<iframe src=\"https://coupa.ng/ckJrKH\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "알프스 여행 준비",
      "description": "알프스 지역 여행 시 방한복, 미끄럼 방지 신발을 준비하는 것이 좋습니다. 특히 겨울철에는 필수입니다."
    },
    {
      "title": "여행자 보험",
      "description": "겨울 스포츠 활동 커버 여부를 확인하는 여행자 보험 가입을 권장합니다. 스키나 스노보드를 즐길 계획이라면 보험 가입이 필수입니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "오스트리아는 봄(4~6월)과 가을(9~10월)이 가장 여행하기 좋은 시기입니다. 날씨가 온화하고 관광객이 상대적으로 적습니다. 여름(7~8월)은 따뜻하고 음악 축제가 많으며, 겨울(12~2월)은 추우나 알프스 스키와 크리스마스 마켓을 즐기기에 좋습니다."
    }
  ],
  "visa": [
    {
      "title": "무비자 입국",
      "description": "한국인은 솅겐 지역(오스트리아 포함)에서 180일 중 최대 90일간 무비자로 머물 수 있습니다. 여권은 솅겐 지역을 떠나는 날 기준으로 3개월 이상 남아 있어야 하고, 발급일이 10년 이내여야 합니다. 입국 심사에서 귀국 또는 다음 목적지 항공권을 요구받을 수 있으니 준비하시기 바랍니다."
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
      "name": "Vienna",
      "nameKo": "빈"
    },
    {
      "name": "Salzburg",
      "nameKo": "잘츠부르크"
    },
    {
      "name": "Innsbruck",
      "nameKo": "인스브루크"
    }
  ],
  "phraseSet": "german",
  "profile": {
    "capitalKo": "빈",
    "region": "Europe · Western Europe",
    "regionKo": "유럽 · 서유럽",
    "population": 9100000,
    "languagesKo": [
      "독일어"
    ],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
