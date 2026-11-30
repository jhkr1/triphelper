// belgium 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "belgium",
  "countryCode": "be",
  "isoNumeric": 56,
  "center": { "lat": 50.85, "lng": 4.35 },
  "name": "벨기에",
  "nameEn": "Belgium",
  "keywords": ["벨기에", "belgium", "belgië", "belgique", "브뤼셀", "brussels", "브뤼헤", "bruges", "겐트", "ghent", "안트베르펜", "antwerp"],
  "flag": "🇧🇪",
  "languageCode": "nl-BE",
  "summary": "중세 운하 도시와 초콜릿, 와플, 맥주를 기차로 잇는 벨기에 여행 가이드.",
  "currency": { "code": "EUR", "name": "유로", "symbol": "€" },
  "manners": [
    { "title": "지역마다 다른 언어", "description": "북쪽 플랑드르(브뤼헤·겐트·안트베르펜)는 네덜란드어, 남쪽 왈로니아는 프랑스어를 쓰고 브뤼셀은 두 언어를 함께 씁니다. 플랑드르에서는 프랑스어보다 영어로 말을 거는 편이 좋습니다." },
    { "title": "인사", "description": "가게에 들어갈 때 플랑드르에서는 '할로(Hallo)', 브뤼셀·왈로니아에서는 '봉주르(Bonjour)'라고 인사합니다." },
    { "title": "팁 문화", "description": "식당 요금에는 서비스료가 들어 있어 팁을 꼭 주지 않아도 됩니다. 서비스가 좋았다면 잔돈을 남기는 정도면 충분합니다." },
    { "title": "자전거 도로", "description": "겐트, 브뤼헤, 안트베르펜은 자전거가 많습니다. 붉은색이나 따로 표시된 자전거 도로로 걷지 마세요." },
    { "title": "소매치기 주의", "description": "브뤼셀 남역(Midi), 그랑플라스, 지하철처럼 붐비는 곳에서 소매치기가 잦습니다. 가방은 앞으로 메고 휴대전화를 탁자 위에 두지 마세요." }
  ],
  "souvenirs": [
    { "title": "초콜릿(프랄린)", "description": "속을 채운 벨기에식 초콜릿 프랄린이 대표 선물입니다. 초콜릿 가게에서 원하는 것을 골라 상자에 담아 살 수 있습니다. 더운 날에는 녹지 않게 보냉 가방에 넣으세요." },
    { "title": "맥주와 전용 잔", "description": "수도원 맥주(트라피스트)를 비롯해 종류가 매우 많고, 맥주마다 전용 잔이 있습니다. 병은 깨지지 않게 싸서 위탁 수하물에 넣으세요." },
    { "title": "스페퀼로스 과자", "description": "계피 향이 나는 얇은 과자(스페퀼로스)와 스프레드는 마트에서 저렴하게 살 수 있어 나눠 주기 좋습니다." },
    { "title": "레이스", "description": "브뤼헤의 보빈 레이스는 전통 공예품입니다. 손으로 만든 제품은 비싸니 가게에서 수제품인지 물어보세요." },
    { "title": "땡땡 굿즈", "description": "만화 '땡땡의 모험'은 벨기에 작가 에르제의 작품입니다. 브뤼셀의 전문 매장에서 피규어와 그림책을 살 수 있습니다." }
  ],
  "market": [
    { "title": "슈퍼마켓", "description": "델레즈(Delhaize), 콜뤼트(Colruyt), 까르푸, 알디, 리들에서 물, 맥주, 초콜릿, 과자를 저렴하게 살 수 있습니다. 일요일에는 쉬는 곳이 많습니다." },
    { "title": "드러그스토어", "description": "크라위드바트(Kruidvat) 같은 드러그스토어에서 화장품, 선크림, 생활용품을 살 수 있습니다." },
    { "title": "약국", "description": "약국(Apotheek·Pharmacie)에서 기본 상비약을 살 수 있습니다. 녹색 십자 간판을 찾으세요." },
    { "title": "벼룩시장", "description": "브뤼셀 주 드 발 광장(Place du Jeu de Balle)에서는 아침마다 벼룩시장이 열려 오래된 그릇과 소품을 구경할 수 있습니다." }
  ],
  "essentials": [
    { "title": "전기 어댑터", "description": "벨기에는 E 타입 콘센트(230V, 50Hz)를 씁니다. 대부분의 한국 플러그가 들어가지만 콘센트 가운데 접지 핀 때문에 안 맞는 경우가 있어 멀티 어댑터를 챙기면 안심입니다." },
    { "title": "기차 이동", "description": "브뤼셀, 브뤼헤, 겐트, 안트베르펜은 기차로 1시간 안팎이라 한 도시에 묵으며 당일치기로 다니기 좋습니다. 표는 벨기에 철도(SNCB) 앱이나 역 발매기에서 삽니다." },
    { "title": "우산과 겉옷", "description": "일 년 내내 비가 자주 오고 날씨가 쉽게 바뀝니다. 작은 우산과 바람막이를 챙기세요." },
    { "title": "여행자 보험", "description": "솅겐 지역 여행에는 의료비를 보장하는 여행자 보험을 권합니다." },
    { "title": "여행경보 확인", "description": "출발 전 외교부 해외안전여행 누리집(0404.go.kr)에서 최신 여행경보와 안전 정보를 확인하세요." },
    { "title": "여행하기 좋은 시기", "description": "5월~9월이 낮이 길고 걷기 좋습니다. 12월에는 브뤼셀과 브뤼헤에 크리스마스 마켓이 열립니다. 겨울은 해가 짧고 흐린 날이 많습니다." }
  ],
  "visa": [
    { "title": "무비자 입국 (솅겐 90일)", "description": "한국인은 관광 목적으로 솅겐 지역 전체에서 180일 중 최대 90일까지 비자 없이 머물 수 있으며, 다른 솅겐 국가에서 머문 날도 함께 셉니다. 여권은 솅겐 지역을 떠나는 날로부터 3개월 이상 남아 있어야 하고 발급된 지 10년이 지나지 않아야 합니다. 입국 때 유럽 출입국 시스템(EES)에 지문과 얼굴 사진을 등록합니다. 사전 여행 허가(ETIAS)는 시행 전이며(시행되면 신청비 20유로, 18세 미만·70세 이상 면제) 출발 전 공식 사이트(travel-europe.europa.eu)에서 시행 여부를 확인하세요.", "sources": [{ "url": "https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/european-travel-information-authorisation-system_en", "checked": "2026-11-30" }, { "url": "https://home-affairs.ec.europa.eu/news/main-differences-between-ees-and-etias-what-travellers-need-know-2026-04-28_en", "checked": "2026-11-30" }, { "url": "https://home-affairs.ec.europa.eu/news/european-travel-authorisation-etias-will-cost-eur-20-2025-07-17_en", "checked": "2026-11-30" }] }
  ],
  "cities": [
    { "name": "Brussels", "nameKo": "브뤼셀" },
    { "name": "Bruges", "nameKo": "브뤼헤" },
    { "name": "Ghent", "nameKo": "겐트" },
    { "name": "Antwerp", "nameKo": "안트베르펜" }
  ],
  "phraseSet": "dutch",
  "profile": {
    "capitalKo": "브뤼셀",
    "region": "Europe · Western Europe",
    "regionKo": "유럽 · 서유럽",
    "population": 11830000,
    "languagesKo": ["네덜란드어", "프랑스어", "독일어"],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
