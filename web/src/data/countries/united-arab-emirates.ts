// united-arab-emirates 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "united-arab-emirates",
  "countryCode": "ae",
  "isoNumeric": 784,
  "center": { "lat": 25.2, "lng": 55.27 },
  "name": "아랍에미리트",
  "nameEn": "United Arab Emirates",
  "keywords": ["아랍에미리트", "uae", "united arab emirates", "두바이", "dubai", "아부다비", "abu dhabi"],
  "flag": "🇦🇪",
  "languageCode": "ar-AE",
  "summary": "사막 위 초고층 빌딩과 전통 시장이 공존하는 두바이·아부다비 여행 가이드.",
  "currency": { "code": "AED", "name": "아랍에미리트 디르함", "symbol": "AED" },
  "manners": [
    { "title": "옷차림", "description": "쇼핑몰이나 관공서 같은 공공장소에서는 어깨와 무릎을 가리는 옷이 무난합니다. 모스크에 들어갈 때는 팔다리를 가리고, 여성은 머리카락도 가려야 합니다." },
    { "title": "공공장소 예절", "description": "공공장소에서 지나친 애정 표현, 큰 소리 다툼, 무례한 손짓은 처벌받을 수 있습니다. 술은 허가받은 호텔·식당 등에서만 마시고 길에서 취한 모습을 보이지 마세요." },
    { "title": "사진 촬영", "description": "현지인, 특히 여성을 허락 없이 찍지 마세요. 정부 건물이나 군사 시설은 촬영이 금지된 곳이 있습니다." },
    { "title": "라마단", "description": "라마단 기간에는 해가 떠 있는 동안 공공장소에서 먹고 마시는 것을 삼가는 것이 예의입니다. 식당 운영 시간이 바뀌니 미리 확인하세요." }
  ],
  "souvenirs": [
    { "title": "대추야자(데이츠)", "description": "견과류나 초콜릿을 넣은 고급 대추야자는 중동을 대표하는 선물입니다. 선물용 상자로 예쁘게 포장해 팝니다." },
    { "title": "아랍 향수", "description": "우드(침향) 향이 짙은 아랍 전통 향수와 향(바쿠르)이 인기입니다. 향수 시장(수크)에서 원하는 향을 시향해 보고 고를 수 있습니다." },
    { "title": "낙타 우유 초콜릿", "description": "낙타 우유로 만든 초콜릿은 두바이에서만 볼 수 있는 이색 기념품입니다." },
    { "title": "금 장신구", "description": "두바이 골드 수크에서는 무게와 순도에 따라 값을 매기는 금 장신구를 살 수 있습니다. 가격 흥정이 가능합니다." }
  ],
  "market": [
    { "title": "대형 마트", "description": "까르푸(Carrefour), 룰루(Lulu) 같은 대형 마트에서 대추야자, 향신료, 아랍 과자를 저렴하게 살 수 있습니다." },
    { "title": "쇼핑몰", "description": "두바이 몰, 몰 오브 더 에미리츠 같은 대형 쇼핑몰은 쇼핑뿐 아니라 더위를 피하는 실내 관광지 역할도 합니다." },
    { "title": "약국과 상비약", "description": "일부 감기약·진통제 성분은 반입이 제한됩니다. 처방약을 가져갈 때는 영문 처방전을 챙기고, 반입 가능 여부를 미리 확인하세요." },
    { "title": "부가세 환급", "description": "물건값에 부가세(5%)가 붙으며, 관광객은 등록된 매장에서 산 물건의 부가세를 출국할 때 환급받을 수 있습니다. 구매 시 여권을 보여 주세요." }
  ],
  "essentials": [
    { "title": "전기 어댑터", "description": "아랍에미리트는 G 타입 콘센트(230V, 50Hz, 영국식 3핀)를 씁니다. 한국 플러그는 들어가지 않으니 어댑터가 필요합니다." },
    { "title": "교통카드", "description": "두바이 지하철·버스는 놀(Nol) 카드로 탑니다. 지하철에는 여성·어린이 전용 칸과 프리미엄 칸이 있어 일반석 표로 타면 벌금을 낼 수 있습니다." },
    { "title": "더위 대비", "description": "여름(6월~9월)에는 낮 기온이 40도를 훌쩍 넘습니다. 야외 일정은 아침이나 해 질 녘에 잡고 물을 자주 마시세요. 실내는 냉방이 강해 얇은 겉옷이 필요합니다." },
    { "title": "여행자 보험", "description": "의료비가 비싼 편이라 의료비를 넉넉히 보장하는 여행자 보험을 권합니다." },
    { "title": "여행경보 확인", "description": "외교부는 2026년 3월 8일 아랍에미리트 전 지역에 여행경보 3단계(출국권고)를 발령했습니다. 여행 예정이라면 취소하거나 미루도록 권고하는 단계입니다. 경보 단계는 수시로 바뀌니 출발 전 외교부 해외안전여행 누리집(0404.go.kr)에서 최신 단계를 꼭 확인하세요.", "sources": [{ "url": "https://www.0404.go.kr/ntnSafetyInfo/135/detail", "checked": "2026-11-30" }, { "url": "https://ae.mofa.go.kr/ae-ko/brd/m_11118/view.do?seq=1346407", "checked": "2026-11-30" }] },
    { "title": "여행하기 좋은 시기", "description": "11월~3월이 덥지 않아 여행하기 가장 좋습니다. 주말은 토·일요일이고, 금요일 낮에는 예배 시간 때문에 문을 늦게 여는 곳이 있습니다." }
  ],
  "visa": [
    { "title": "무비자 입국", "description": "한국인은 관광 목적으로 최대 90일간 비자 없이 입국할 수 있습니다. 여권은 입국일 기준 6개월 이상 남아 있어야 합니다. 입국 조건은 바뀔 수 있으니 출발 전 항공사나 주한 아랍에미리트 대사관 안내를 확인하세요." }
  ],
  "cities": [
    { "name": "Dubai", "nameKo": "두바이" },
    { "name": "Abu Dhabi", "nameKo": "아부다비" },
    { "name": "Sharjah", "nameKo": "샤르자" }
  ],
  "phraseSet": "arabic",
  "profile": {
    "capitalKo": "아부다비",
    "region": "Asia · Western Asia",
    "regionKo": "아시아 · 서아시아",
    "population": 10700000,
    "languagesKo": ["아랍어", "영어"],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
