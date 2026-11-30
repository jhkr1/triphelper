// macau 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "macau",
  "countryCode": "mo",
  "isoNumeric": null,
  "center": { "lat": 22.19, "lng": 113.54 },
  "name": "마카오",
  "nameEn": "Macau",
  "keywords": ["마카오", "macau", "macao", "코타이", "cotai", "타이파", "taipa", "마카오 특별행정구"],
  "flag": "🇲🇴",
  "languageCode": "zh-HK",
  "summary": "포르투갈풍 옛 거리와 화려한 리조트가 함께 있는 마카오 여행 가이드.",
  "currency": { "code": "MOP", "name": "마카오 파타카", "symbol": "MOP$" },
  "manners": [
    { "title": "팁 문화", "description": "호텔과 식당 대부분은 계산서에 10% 봉사료를 붙이므로 따로 팁을 주지 않아도 됩니다. 서비스가 좋았다면 잔돈을 남기는 정도면 충분합니다." },
    { "title": "카지노 예절", "description": "카지노는 만 21세 이상만 들어갈 수 있고 여권 등 신분증을 확인합니다. 카지노 안에서는 사진·동영상 촬영이 금지되어 있습니다." },
    { "title": "금연 구역", "description": "식당, 쇼핑몰, 버스 정류장 등 실내외 공공장소 대부분이 금연 구역이며 어기면 벌금을 냅니다. 지정된 흡연 구역만 이용하세요." },
    { "title": "성당·사원 예절", "description": "성당과 사원에서는 조용히 하고, 미사나 예불 중에는 촬영을 삼가세요. 향을 피우는 사원에서는 불씨에 옷이 닿지 않게 조심하세요." }
  ],
  "souvenirs": [
    { "title": "아몬드 쿠키", "description": "마카오를 대표하는 간식 선물입니다. 세나도 광장과 성 바울 성당 유적으로 가는 길에 과자점이 모여 있어 시식해 보고 살 수 있습니다." },
    { "title": "에그롤·땅콩 과자", "description": "바삭한 에그롤과 땅콩 캔디도 가볍고 오래 두고 먹을 수 있어 선물로 좋습니다." },
    { "title": "포르투갈 식품", "description": "포르투갈산 와인, 정어리 통조림, 올리브유를 파는 가게가 있어 마카오다운 선물을 고를 수 있습니다." },
    { "title": "육포는 주의", "description": "골목마다 육포 가게가 있지만 고기가 들어간 가공품은 한국으로 가져올 수 없습니다. 현지에서 맛보는 것으로 만족하세요." }
  ],
  "market": [
    { "title": "편의점", "description": "세븐일레븐, 서클K 같은 편의점이 곳곳에 있어 음료, 간식, 교통카드 충전을 해결할 수 있습니다." },
    { "title": "슈퍼마켓", "description": "산 미우(San Miu), 로열(Royal) 같은 슈퍼마켓에서 과자와 차, 포르투갈 식품을 호텔보다 저렴하게 살 수 있습니다." },
    { "title": "약국", "description": "약국(藥房)에서 진통제, 소화제 같은 일반의약품을 살 수 있습니다. 평소 먹는 약은 한국에서 챙겨 가세요." },
    { "title": "홍콩 달러 사용", "description": "홍콩 달러를 대부분 1:1로 받지만 거스름돈은 파타카로 주는 경우가 많습니다. 파타카는 홍콩에서 쓰기 어려우니 남지 않게 쓰세요. 카드와 간편결제도 널리 쓰입니다." }
  ],
  "essentials": [
    { "title": "전기 어댑터", "description": "마카오는 G 타입 콘센트(220V, 50Hz, 영국식 3핀)를 씁니다. 한국 플러그가 들어가지 않으니 G 타입 어댑터를 챙기세요." },
    { "title": "교통", "description": "버스는 마카오 패스(교통카드)나 간편결제로 탑니다. 경전철(LRT)이 타이파와 코타이를 잇고, 호텔·카지노 무료 셔틀버스도 다니지만 노선과 운행 시간이 바뀌기도 하니 미리 확인하세요." },
    { "title": "홍콩에서 이동", "description": "홍콩에서 페리로 약 1시간, 강주아오 대교 셔틀버스로 약 1시간 걸립니다. 국경을 넘는 것이라 여권이 필요합니다." },
    { "title": "여행자 보험", "description": "의료비, 도난, 항공 지연을 보장하는 여행자 보험을 권합니다." },
    { "title": "여행경보 확인", "description": "출발 전 외교부 해외안전여행 누리집(0404.go.kr)에서 최신 여행경보와 안전 정보를 확인하세요." },
    { "title": "여행하기 좋은 시기", "description": "10월~12월이 선선하고 맑아 가장 좋습니다. 6월~9월은 덥고 습하며 태풍이 오는 시기라 기상 예보를 확인하세요." },
    { "title": "전자담배 반입 금지", "description": "마카오는 전자담배를 가지고 들어오거나 나갈 수 없으며, 어기면 4,000파타카의 벌금을 냅니다. 2027년 1월 1일부터는 이 벌금이 10,000파타카로 오르고, 2027년 7월 1일부터는 숙소 밖에서 전자담배를 가지고 있거나 피우기만 해도 1,500파타카의 벌금을 냅니다.", "sources": [{ "url": "https://www.gov.mo/zh-hant/news/1276602/", "checked": "2026-11-30" }] }
  ],
  "visa": [
    { "title": "무비자 입국", "description": "한국인은 관광 목적으로 최대 90일간 비자 없이 입국할 수 있습니다. 여권은 체류 예정 기간에 더해 90일 이상 남아 있어야 하며, 홍콩·중국 본토는 따로 입국 심사를 받습니다. 입국 조건은 바뀔 수 있으니 출발 전 외교부 해외안전여행 누리집에서 확인하세요.", "sources": [{ "url": "https://www.gov.mo/en/services/ps-1474/faqs/", "checked": "2026-11-30" }, { "url": "https://www.gov.mo/en/services/ps-1474/ps-1474b/", "checked": "2026-11-30" }] }
  ],
  "cities": [
    { "name": "Macau", "nameKo": "마카오" },
    { "name": "Taipa", "nameKo": "타이파" },
    { "name": "Coloane", "nameKo": "콜로안" }
  ],
  "phraseSet": "chinese",
  "profile": {
    "capitalKo": "마카오",
    "region": "Asia · Eastern Asia",
    "regionKo": "아시아 · 동아시아",
    "population": 690000,
    "languagesKo": ["중국어(광둥어)", "포르투갈어"],
    "drivingSide": "left"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
