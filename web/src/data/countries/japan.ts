// japan 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "japan",
  "countryCode": "jp",
  "isoNumeric": 392,
  "center": {
    "lat": 35.69,
    "lng": 139.69
  },
  "name": "일본",
  "nameEn": "Japan",
  "keywords": [
    "일본",
    "japan",
    "日本",
    "nihon"
  ],
  "flag": "🇯🇵",
  "languageCode": "ja-JP",
  "summary": "섬세한 서비스와 다양한 지역 문화를 즐길 수 있는 일본 여행 체크리스트.",
  "currency": {
    "code": "JPY",
    "name": "일본 엔",
    "symbol": "¥"
  },
  "manners": [
    {
      "title": "대중교통 예의",
      "description": "지하철에서 통화는 금지이며, 무음 모드를 유지하는 것이 좋습니다. 출퇴근 시간대에는 가방을 앞으로 메는 것이 예의입니다."
    },
    {
      "title": "식당 문화",
      "description": "일본에서는 팁을 주지 않습니다. 대부분의 식당은 식사 후 출구 쪽 계산대에서 계산하며, 라멘·규동 가게처럼 식권 자판기로 먼저 결제하는 곳도 많습니다."
    },
    {
      "title": "가정 방문 예절",
      "description": "가정집 방문 시 작은 선물을 준비하면 좋습니다. 실내에서는 반드시 신발을 벗어야 하며, 신발은 현관에 정돈하여 둡니다."
    },
    {
      "title": "쓰레기 처리",
      "description": "쓰레기는 분리배출이 일반적이며, 공공 쓰레기통이 적습니다. 편의점이나 지하철역의 쓰레기통을 이용하거나, 개인 쓰레기는 호텔로 가져가는 것이 좋습니다."
    },
    {
      "title": "신사/사찰 방문",
      "description": "신사에서는 두 번 절하고 두 번 손뼉을 친 뒤 한 번 더 절하는 것이 일반적입니다. 사찰에서는 손뼉을 치지 않고 조용히 합장하여 인사합니다. 참배 전 손을 씻는 정화 의식도 있습니다."
    },
    {
      "title": "화장실 이용",
      "description": "일본의 화장실은 매우 깨끗하고 고급 기능이 많습니다. 휴지는 변기에 버리며, 휴지통이 없는 경우가 많습니다. 공중화장실은 대부분 무료이며, 지하철역, 편의점, 백화점 등에서 쉽게 찾을 수 있습니다."
    }
  ],
  "souvenirs": [
    {
      "title": "과자 및 스낵",
      "description": "도쿄 바나나, 시로이 코이비토, 킷캣 지역 한정판 등이 인기 기념품입니다. 각 지역별로 특색 있는 과자들이 있어 선물용으로 좋습니다."
    },
    {
      "title": "전통 공예품",
      "description": "유젠 손수건, 하시(젓가락), 도자기 등 전통 공예품이 인기입니다. 교토, 가나자와 등 전통 공예품으로 유명한 지역에서 구매할 수 있습니다."
    },
    {
      "title": "전통 과자 및 주류",
      "description": "전통 과자 와가시와 지역 사케, 위스키 등이 좋은 선물이 됩니다. 각 지역별 특산 주류도 다양하게 구매할 수 있습니다."
    },
    {
      "title": "뷰티 제품",
      "description": "드럭스토어에서 시세이도, 오르비스, 로토제약 등 일본 뷰티 브랜드 제품을 구매할 수 있습니다. 마스크팩, 선크림, 아이크림 등이 인기입니다."
    },
    {
      "title": "면세점 상품",
      "description": "공항 면세점에서는 공항 한정 과자, 일본 위스키와 사케 등이 인기입니다. 출국 직전에 선물을 한 번에 구매하기 좋습니다."
    }
  ],
  "market": [
    {
      "title": "드럭스토어 상비약",
      "description": "샤론파스·로이히츠보코(동전파스) 같은 통증 패치, 오타이산 위장약 등이 약국이나 드럭스토어에서 인기입니다. 처방전 없이 구매 가능한 일반의약품입니다."
    },
    {
      "title": "편의점 추천템",
      "description": "편의점에서 온천 달걀, 오니기리, 프리미엄 커피 등을 구매할 수 있습니다. 24시간 운영되며 전국 어디서나 쉽게 찾을 수 있습니다."
    },
    {
      "title": "생활용품",
      "description": "닌텐도 캐릭터 문구, 무지(MUJI) 정리용품 등이 인기입니다. 일본의 실용적이고 디자인이 뛰어난 생활용품들을 만나볼 수 있습니다."
    },
    {
      "title": "키친템",
      "description": "사카이·세키 등 유명 산지의 일본 식칼, 교토 말차 가루 등이 좋은 선물이 됩니다. 칼은 기내 반입이 안 되므로 위탁 수하물에 넣어야 합니다."
    },
    {
      "title": "뷰티템",
      "description": "사보리노 아침 마스크 등 뷰티 제품을 드럭스토어에서 구매할 수 있습니다. 다양한 브랜드와 가격대가 있습니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "일본은 콘센트 타입 A·B(납작한 11자형, 100V, 50/60Hz)를 사용하므로 한국 플러그용 변환 어댑터(돼지코)가 필요합니다. 휴대폰·노트북 충전기는 대부분 100~240V를 지원하지만, 드라이기 등 220V 전용 제품은 전압 변환기가 필요할 수 있으니 기기의 전압 지원 범위를 확인하시기 바랍니다."
    },
    {
      "title": "인터넷 및 교통패스",
      "description": "eSIM을 사전 구매하면 편리합니다. JR 패스는 '단기체재' 자격으로 입국한 외국인 여행자만 이용할 수 있으며, 온라인으로 구매한 뒤 일본 역에서 여권을 제시하고 실물 패스를 받습니다. 가격이 크게 올라 일정에 따라 지역 패스가 더 저렴할 수 있으니 출발 전 공식 사이트에서 확인하세요."
    },
    {
      "title": "일본 eSIM",
      "link": "https://link.coupang.com/a/c5SfTd",
      "iframe": "<iframe src=\"https://coupa.ng/ckJrwJ\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "교통카드",
      "description": "스이카(Suica)·파스모(PASMO)는 역 발매기에서 실물 카드로 구입하거나, 아이폰이라면 애플 월렛 또는 'Welcome Suica Mobile' 앱으로 발급할 수 있습니다. 버스, 지하철, 편의점 등에서 사용 가능합니다."
    },
    {
      "title": "현금 준비",
      "description": "일본은 아직도 현금 중심 사회이므로 소액 현금이 필요합니다. 해외 카드는 세븐일레븐의 세븐은행 ATM(한국어 화면 지원, 1회 최대 10만 엔·마그네틱 카드는 3만 엔)과 우체국(유초은행) ATM(1회 최대 5만 엔, 일부 카드는 1회 220엔 수수료)에서 출금할 수 있습니다. 이온몰 등의 이온은행 ATM은 2026년 12월 16일부터 해외 발행 Visa·Mastercard·은련 카드로 출금하면 1회 880엔(세금 포함)의 수수료가 붙으니 피하는 것이 좋습니다. 세븐은행 수수료는 카드 브랜드마다 다르고, 어느 ATM이든 카드사 수수료가 따로 붙을 수 있으니 출국 전 카드사에 확인하세요.",
      "sources": [
        { "url": "https://www.sevenbank.co.jp/intlcard/card2.html", "checked": "2026-11-30" },
        { "url": "https://www.sevenbank.co.jp/intlcard/service2.html", "checked": "2026-11-30" },
        { "url": "https://www.jp-bank.japanpost.jp/kojin/access/atm/kj_acs_atm_ias.html", "checked": "2026-11-30" },
        { "url": "https://www.aeonbank.co.jp/atm/card/securities-credit/oversea/fee/", "checked": "2026-11-30" }
      ]
    },
    {
      "title": "면세(택스프리) 쇼핑",
      "description": "2026년 11월 1일부터 환급 방식으로 바뀌었습니다. 면세점에서도 소비세를 포함한 가격을 먼저 내고, 출국할 때 세관 확인을 받은 뒤 돌려받습니다. 같은 가게에서 하루 5,000엔 이상(세금 제외) 사면 대상이며, 구입일로부터 90일 안에 출국 공항에서 짐을 부치기 전에 산 물건을 모두 가지고 면세 수속 단말기에 여권을 대야 합니다. 세관 확인은 영수증 단위라서, 한 영수증에 든 물건 중 하나라도 없거나 일본에서 먹고 쓴 것이 있으면 그 영수증 전체가 환급되지 않습니다. 여행 중에 먹을 과자·음료나 쓸 화장품은 가져갈 물건과 따로 계산해 영수증을 나눠 두세요. 환급 방법(현금·카드 등)은 가게마다 다르니 살 때 확인하세요.",
      "sources": [
        { "url": "https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html", "checked": "2026-11-30" },
        { "url": "https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00054.html", "checked": "2026-11-30" },
        { "url": "https://www.nta.go.jp/publication/pamph/shohi/menzei/201805/0523.htm", "checked": "2026-11-30" }
      ]
    },
    {
      "title": "출국세(국제관광여객세)",
      "description": "2026년 7월 1일부터 일본을 출국할 때마다 1인당 3,000엔(이전 1,000엔)의 국제관광여객세가 붙습니다. 보통 항공권 요금에 포함되어 함께 결제되므로 따로 낼 필요는 없습니다.",
      "sources": [
        { "url": "https://www.mlit.go.jp/kankocho/seisaku_seido/kihonkeikaku/inbound_kaifuku/ryokakuzei.html", "checked": "2026-11-30" },
        { "url": "https://www.nta.go.jp/publication/pamph/kansetsu/kanko/", "checked": "2026-11-30" }
      ]
    },
    {
      "title": "여행자 보험",
      "description": "자연재해 및 의료 커버를 포함한 여행자 보험 가입을 권장합니다. 일본은 지진이 빈번하므로 보험 가입이 필수입니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "일본은 봄(3~5월)과 가을(9~11월)이 가장 여행하기 좋은 시기입니다. 봄에는 벚꽃이 만개하고, 가을에는 단풍이 아름답습니다. 여름(6~8월)은 장마와 무더위가 있고, 겨울(12~2월)은 스키를 즐기기에 좋습니다."
    }
  ],
  "visa": [
    {
      "title": "무비자 입국",
      "description": "한국인은 관광 목적으로 최대 90일간 무비자 입국이 가능합니다. 여권은 체류 기간 동안 유효하면 되며(일본은 6개월 이상 잔여 기간을 요구하지 않지만, 일부 항공사는 자체 기준을 둘 수 있습니다), 귀국 또는 제3국행 항공권을 소지하는 것이 좋습니다."
    },
    {
      "title": "입국 시 필요 서류",
      "description": "유효한 여권과 귀국(또는 제3국행) 항공권을 준비하시기 바랍니다. 숙소 예약 확인서가 필수 서류는 아니지만, 입국 심사에서 체류지 주소·여행 목적·체류 기간을 물어볼 수 있으니 숙소 정보를 바로 보여줄 수 있게 준비하는 것이 좋습니다."
    },
    {
      "title": "Visit Japan Web·JESTA",
      "description": "입국 전 'Visit Japan Web'에 입국·세관 정보를 등록하면 QR 코드로 빠르게 수속할 수 있습니다. 일본의 전자여행허가(JESTA)는 2028년도 이후 도입 예정으로 현재는 필요하지 않습니다. 도입 시기는 바뀔 수 있으니 출발 전 공식 사이트에서 확인하세요."
    }
  ],
  "cities": [
    {
      "name": "Tokyo",
      "nameKo": "도쿄"
    },
    {
      "name": "Osaka",
      "nameKo": "오사카"
    },
    {
      "name": "Kyoto",
      "nameKo": "교토"
    }
  ],
  "phraseSet": "japanese",
  "profile": {
    "capitalKo": "도쿄",
    "region": "Asia · Eastern Asia",
    "regionKo": "아시아 · 동아시아",
    "population": 123000000,
    "languagesKo": [
      "일본어"
    ],
    "drivingSide": "left"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
