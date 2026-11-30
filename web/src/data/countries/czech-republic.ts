// czech-republic 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "czech-republic",
  "countryCode": "cz",
  "isoNumeric": 203,
  "center": { "lat": 50.08, "lng": 14.42 },
  "name": "체코",
  "nameEn": "Czech Republic",
  "keywords": ["체코", "czech", "czechia", "체코 공화국", "프라하", "prague", "체스키크룸로프"],
  "flag": "🇨🇿",
  "languageCode": "cs-CZ",
  "summary": "동화 같은 붉은 지붕과 중세 골목을 걷는 프라하·체코 여행 가이드.",
  "currency": { "code": "CZK", "name": "체코 코루나", "symbol": "Kč" },
  "manners": [
    { "title": "팁 문화", "description": "식당에서는 서비스가 만족스러우면 음식값의 10% 안팎을 팁으로 줍니다. 계산할 때 직원에게 팁을 포함한 금액을 말하면 됩니다. 계산서에 봉사료가 이미 붙어 있는지 먼저 확인하세요." },
    { "title": "인사", "description": "가게나 식당에 들어갈 때 '도브리 덴(안녕하세요)', 나올 때 '나 스흘레다노우(안녕히 계세요)'라고 인사하면 친절하게 맞아 줍니다." },
    { "title": "대중교통 표", "description": "프라하 트램·지하철 표는 처음 탈 때 개찰기에 찍어(유효화) 시간을 시작해야 합니다. 앱으로 산 표는 탑승 전에 활성화하세요. 검표원이 불시에 검사하며 벌금이 큽니다." },
    { "title": "소지품 주의", "description": "카를교, 구시가 광장, 붐비는 트램에서는 소매치기를 조심하세요. 가방은 앞으로 메고 휴대폰을 테이블 위에 두지 마세요." }
  ],
  "souvenirs": [
    { "title": "보헤미안 크리스털", "description": "체코는 유리·크리스털 공예로 유명합니다. 잔, 화병, 장식품을 전문 매장에서 사면 품질 보증서를 받을 수 있습니다." },
    { "title": "마리오네트 인형", "description": "체코 전통 인형극에서 쓰는 마리오네트가 대표 기념품입니다. 손으로 만든 제품은 값이 꽤 나가니 매장을 비교해 보세요." },
    { "title": "맥주 화장품", "description": "맥주 효모를 넣은 샴푸·비누 같은 체코 브랜드 화장품이 선물로 인기입니다." },
    { "title": "온천 웨하스", "description": "카를로비바리 온천 지역의 동그란 웨하스(오플라트키)는 가볍고 달콤한 간식 선물입니다." }
  ],
  "market": [
    { "title": "슈퍼마켓", "description": "알베르트(Albert), 빌라(Billa), 리들(Lidl) 같은 슈퍼마켓에서 체코 맥주, 초콜릿, 과자를 저렴하게 살 수 있습니다." },
    { "title": "드러그스토어", "description": "dm 같은 드러그스토어에서 유럽 화장품, 비타민, 생활용품을 살 수 있습니다." },
    { "title": "약국", "description": "약국(Lékárna)에서 기본 상비약을 살 수 있습니다. 녹색 십자 간판을 찾으세요." },
    { "title": "환전 주의", "description": "관광지 환전소는 '수수료 없음'이라고 써 놓고 환율이 나쁜 곳이 많습니다. 카드 결제나 은행 ATM을 이용하고, 카드 결제 때 원화가 아닌 코루나로 결제하세요." }
  ],
  "essentials": [
    { "title": "전기 어댑터", "description": "체코는 E 타입 콘센트(230V, 50Hz)를 씁니다. 대부분의 한국 플러그가 들어가지만 접지 핀 모양 때문에 안 맞는 경우가 있어 멀티 어댑터를 챙기면 안심입니다." },
    { "title": "대중교통 앱", "description": "프라하 대중교통 표는 공식 앱(PID Lítačka)으로 살 수 있어 편리합니다. 24시간·72시간 표가 있어 여행 일정에 맞춰 고르세요." },
    { "title": "편한 신발", "description": "구시가와 성 주변은 돌길과 오르막이 많습니다. 쿠션 좋은 운동화를 신으세요." },
    { "title": "여행자 보험", "description": "솅겐 지역 여행에는 의료비를 보장하는 여행자 보험을 권합니다." },
    { "title": "여행경보 확인", "description": "출발 전 외교부 해외안전여행 누리집(0404.go.kr)에서 최신 여행경보와 안전 정보를 확인하세요." },
    { "title": "여행하기 좋은 시기", "description": "5월~9월이 날씨가 좋고 해가 깁니다. 12월에는 크리스마스 마켓이 열려 겨울 여행으로도 인기가 많습니다." }
  ],
  "visa": [
    { "title": "무비자 입국 (솅겐 90일)", "description": "한국인은 관광 목적으로 솅겐 지역 전체에서 180일 중 최대 90일까지 비자 없이 머물 수 있습니다. 여권은 솅겐 지역을 떠나는 날로부터 3개월 이상 남아 있어야 하고 발급된 지 10년이 지나지 않아야 합니다. 입국 때 유럽 출입국 시스템(EES)에 지문과 얼굴 사진을 등록합니다. 사전 여행 허가(ETIAS)는 시행 전이며(시행되면 신청비 20유로, 18세 미만·70세 이상 면제) 출발 전 공식 사이트(travel-europe.europa.eu)에서 시행 여부를 확인하세요.", "sources": [{ "url": "https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/european-travel-information-authorisation-system_en", "checked": "2026-11-30" }, { "url": "https://home-affairs.ec.europa.eu/news/main-differences-between-ees-and-etias-what-travellers-need-know-2026-04-28_en", "checked": "2026-11-30" }, { "url": "https://home-affairs.ec.europa.eu/news/european-travel-authorisation-etias-will-cost-eur-20-2025-07-17_en", "checked": "2026-11-30" }] }
  ],
  "cities": [
    { "name": "Prague", "nameKo": "프라하" },
    { "name": "Cesky Krumlov", "nameKo": "체스키크룸로프" },
    { "name": "Brno", "nameKo": "브르노" },
    { "name": "Karlovy Vary", "nameKo": "카를로비바리" }
  ],
  "phraseSet": "czech",
  "profile": {
    "capitalKo": "프라하",
    "region": "Europe · Central Europe",
    "regionKo": "유럽 · 중앙유럽",
    "population": 10900000,
    "languagesKo": ["체코어"],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
