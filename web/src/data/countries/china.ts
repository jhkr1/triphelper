// china 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "china",
  "countryCode": "cn",
  "isoNumeric": 156,
  "center": {
    "lat": 35.8,
    "lng": 104
  },
  "name": "중국",
  "nameEn": "China",
  "keywords": [
    "중국",
    "china",
    "beijing",
    "shanghai"
  ],
  "flag": "🇨🇳",
  "languageCode": "zh-CN",
  "summary": "광활한 대륙을 여행하며 필요한 중국 여행 핵심 팁.",
  "currency": {
    "code": "CNY",
    "name": "중국 위안",
    "symbol": "¥"
  },
  "manners": [
    {
      "title": "팁 문화",
      "description": "대부분 팁 문화가 없지만, 고급 호텔/투어에서는 소액 팁을 주는 것이 좋습니다. 일반 레스토랑에서는 팁이 필요 없습니다."
    },
    {
      "title": "공공장소 예의",
      "description": "공공장소에서는 큰 소리로 통화하거나 밀치지 않도록 주의하시기 바랍니다. 중국인들은 조용한 공공장소를 선호합니다."
    },
    {
      "title": "보안 검사",
      "description": "공항, 기차역 보안 검사가 엄격하니 시간 여유를 두고 이동하시기 바랍니다. 특히 국제선 공항은 더욱 엄격합니다."
    },
    {
      "title": "사진 촬영 규칙",
      "description": "일부 정부 시설, 군사 구역은 사진 촬영이 금지입니다. 방문 전 안내 표지판을 확인하시기 바랍니다."
    },
    {
      "title": "인터넷 접속",
      "description": "중국에서는 구글, 유튜브, 인스타그램 등 많은 해외 앱·사이트가 차단되며 카카오톡도 불안정할 수 있습니다. 정부 승인을 받지 않은 VPN 사용은 원칙적으로 불법이니 주의하시고, 출국 전 로밍이나 해외 여행용 eSIM을 준비하는 것이 좋습니다."
    },
    {
      "title": "화장실 이용",
      "description": "중국의 공중화장실은 대부분 무료이지만, 일부는 유료입니다. 휴지가 없는 경우가 많으니 휴지를 준비하는 것이 좋습니다. 서양식 좌변기보다 쪼그려 앉는 화변기가 많은 편입니다."
    }
  ],
  "souvenirs": [
    {
      "title": "차 및 차 세트",
      "description": "차(푸얼, 자스민), 전통 차 세트 등이 인기 기념품입니다. 중국의 대표적인 차 문화를 만나볼 수 있습니다."
    },
    {
      "title": "전통 공예품",
      "description": "중국 비단 스카프, 자수 소품 등이 인기입니다. 중국의 전통 공예 기술을 만나볼 수 있습니다."
    },
    {
      "title": "향신료 및 소스",
      "description": "청두 마라 향신료, 훠궈 소스 등이 좋은 선물이 됩니다. 중국 요리를 집에서 재현할 수 있는 재료들을 구매할 수 있습니다."
    },
    {
      "title": "도자기 및 서예 도구",
      "description": "도자기, 중국식 서예 도구 등이 인기입니다. 중국의 전통 예술을 만나볼 수 있습니다."
    },
    {
      "title": "면세점 상품",
      "description": "중국 백주, 중의약 건강식품 등이 면세점에서 인기입니다. 공항 면세점에서 구매할 수 있습니다."
    }
  ],
  "market": [
    {
      "title": "마트 추천템",
      "description": "Hema, Ole 마트의 딤섬 밀키트, 훠궈 재료 등이 인기입니다. 중국의 대표적인 식재료들을 저렴하게 구매할 수 있습니다."
    },
    {
      "title": "약국 상품",
      "description": "약국에서 판매하는 운남백약(云南白药) 파우더·스프레이 등 중국 전통 의약품이 인기입니다. 사용 전 설명서를 확인하고 약사에게 상담하시기 바랍니다."
    },
    {
      "title": "소셜커머스",
      "description": "현지 소셜커머스에서 구입하는 간식, 건조 과일 등이 좋은 선물이 됩니다. 중국의 다양한 간식들을 만나볼 수 있습니다."
    },
    {
      "title": "약국 추천템",
      "description": "감모령(感冒灵) 과립, 판란건(板蓝根) 같은 감기약과 타이거밤 등이 약국에서 인기입니다. 처방전 없이 구매할 수 있는 일반의약품이며, 성분이 한국 약과 다를 수 있으니 약사에게 확인하시기 바랍니다."
    },
    {
      "title": "티 브랜드",
      "description": "창사에서 시작된 차옌웨써(茶颜悦色) 같은 밀크티 전문점이 인기입니다. 매장 음료 외에 찻잎, 차 분말 등 포장 상품도 판매해 선물로 좋습니다."
    }
  ],
  "essentials": [
    {
      "title": "전기 어댑터",
      "description": "중국은 콘센트 타입 A/C/I (220V, 50Hz)를 사용합니다. 멀티어댑터를 준비하는 것이 좋으며, 대부분의 현대 전자제품이 110V~240V를 지원하므로 전압 변환기는 필요 없을 수 있습니다. 여행 전 기기의 전압 지원 범위를 확인하시기 바랍니다."
    },
    {
      "title": "결제 시스템",
      "description": "Alipay, WeChat Pay 실명 인증 및 외국인 카드 연동을 준비하는 것이 좋습니다. 중국에서는 현금보다 모바일 결제가 더 일반적입니다."
    },
    {
      "title": "교통카드",
      "description": "베이징, 상하이 등 대도시에서는 교통카드를 구매하거나 Alipay, WeChat Pay를 통해 모바일 결제로 대중교통을 이용할 수 있습니다. 지하철과 버스에서 사용 가능하며, 일부 지역에서는 QR 코드 스캔으로 결제합니다."
    },
    {
      "title": "인터넷 연결",
      "description": "출국 전 해외 여행용 eSIM이나 로밍을 준비하는 것이 가장 간편하며, 중국에서도 잘 작동합니다. 현지 China Unicom, China Mobile 유심은 공항이나 매장에서 여권으로 실명 등록 후 구입할 수 있습니다."
    },
    {
      "title": "중국/홍콩 eSIM",
      "link": "https://link.coupang.com/a/c5SqEI",
      "iframe": "<iframe src=\"https://coupa.ng/ckJrSV\" width=\"120\" height=\"240\" frameborder=\"0\" scrolling=\"no\" referrerpolicy=\"unsafe-url\" browsingtopics></iframe>"
    },
    {
      "title": "고속철 예약",
      "description": "고속철(고속열차) 티켓은 출발 15일 전(당일 포함)부터 12306 앱이나 여행 예약 앱에서 여권으로 예매할 수 있습니다. 특히 명절이나 연휴 기간에는 예매가 어려울 수 있으니 미리 예약하시기 바랍니다."
    },
    {
      "title": "부가세 환급",
      "description": "같은 날 같은 환급 가맹점에서 200위안 이상 사면 출국할 때 부가세 환급을 받을 수 있고, 일부 가게는 산 자리에서 미리 돌려주는 '즉시 환급'을 합니다.",
      "sources": [
        { "url": "https://www.gov.cn/zhengce/202504/content_7021401.htm", "checked": "2026-11-30" }
      ]
    },
    {
      "title": "보조배터리 주의",
      "description": "2025년 6월 28일부터 중국 국내선에는 중국 3C 인증 표시가 없는 보조배터리를 가지고 탈 수 없습니다. 한국에서 산 보조배터리는 대개 3C 표시가 없으니 중국 국내선을 탈 계획이라면 미리 확인하세요.",
      "sources": [
        { "url": "https://www.caac.gov.cn/XWZX/MHYW/202506/t20250626_227805.html", "checked": "2026-11-30" }
      ]
    },
    {
      "title": "여행자 보험",
      "description": "의료, 여행 지연, 비자 연장 비용을 포함한 여행자 보험 가입을 권장합니다. 중국은 의료비가 비싸므로 보험 가입이 필수입니다."
    },
    {
      "title": "여행하기 좋은 시기",
      "description": "중국은 봄(4~5월)과 가을(9~10월)이 가장 여행하기 좋은 시기입니다. 날씨가 온화하고 관광객이 상대적으로 적습니다. 여름(6~8월)은 매우 덥고 습하지만, 겨울(12~2월)은 북부 지역이 춥지만 남부 지역은 비교적 온화합니다."
    }
  ],
  "visa": [
    {
      "title": "무비자 입국",
      "description": "한국 일반여권 소지자는 관광·비즈니스·친지 방문·교류·경유 목적으로 최대 30일간 무비자로 중국에 입국할 수 있습니다. 이 조치는 현재 2026년 12월 31일까지 시행되며 연장 여부가 바뀔 수 있으니 출발 전 주한중국대사관 공지에서 확인하세요. 30일을 넘게 머물거나 유학·취업 등 다른 목적이라면 비자를 받아야 합니다.",
      "sources": [
        { "url": "https://jeju.china-consulate.gov.cn/lsfw/zjsb/qzsq/202608/t20260813_12003820.htm", "checked": "2026-11-30" }
      ]
    },
    {
      "title": "온라인 입국카드",
      "description": "2025년 11월 20일부터 중국 입국카드를 출발 전에 온라인으로 무료로 작성할 수 있습니다. 중국 국가이민관리국 공식 누리집이나 앱에서 작성하고, 미리 하지 못했다면 공항에서 작성하면 됩니다. 수수료를 받는 가짜 사이트에 주의하세요.",
      "sources": [
        { "url": "https://wb.beijing.gov.cn/en/express/202511/t20251124_4301521.html", "checked": "2026-11-30" },
        { "url": "https://us.china-embassy.gov.cn/lsfw/zj/qz/202512/t20251203_11765336.htm", "checked": "2026-11-30" }
      ]
    }
  ],
  "cities": [
    {
      "name": "Beijing",
      "nameKo": "베이징"
    },
    {
      "name": "Shanghai",
      "nameKo": "상하이"
    },
    {
      "name": "Guangzhou",
      "nameKo": "광저우"
    }
  ],
  "phraseSet": "chinese",
  "profile": {
    "capitalKo": "베이징",
    "region": "Asia · Eastern Asia",
    "regionKo": "아시아 · 동아시아",
    "population": 1410000000,
    "languagesKo": [
      "중국어"
    ],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
