// iceland 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "iceland",
  "countryCode": "is",
  "isoNumeric": 352,
  "center": { "lat": 64.15, "lng": -21.94 },
  "name": "아이슬란드",
  "nameEn": "Iceland",
  "keywords": ["아이슬란드", "iceland", "ísland", "레이캬비크", "reykjavik", "오로라", "링로드", "골든서클", "블루라군"],
  "flag": "🇮🇸",
  "languageCode": "is-IS",
  "summary": "폭포와 빙하, 오로라를 따라 섬을 한 바퀴 도는 아이슬란드 여행 가이드.",
  "currency": { "code": "ISK", "name": "아이슬란드 크로나", "symbol": "kr" },
  "manners": [
    { "title": "수영장·온천 샤워", "description": "수영장과 온천에 들어가기 전에는 탈의실에서 수영복을 벗고 몸을 씻는 것이 규칙입니다. 직원이 확인하기도 하니 꼭 지키세요." },
    { "title": "길가 정차 금지", "description": "경치가 좋다고 도로 위나 좁은 갓길에 차를 세우면 큰 사고가 날 수 있습니다. 사진은 주차장이나 정해진 쉼터에 차를 세운 뒤 찍으세요." },
    { "title": "자연 보호", "description": "이끼는 한번 밟히면 다시 자라는 데 수십 년이 걸립니다. 정해진 길로만 다니고, 이끼 위를 걷거나 돌을 쌓지 마세요." },
    { "title": "검은 모래 해변 파도", "description": "레이니스피아라 같은 남부 해변은 갑자기 큰 파도(스니커 웨이브)가 덮쳐 사람이 휩쓸려 가는 사고가 납니다. 바다에 등을 돌리지 말고 물가에서 멀리 떨어지세요." },
    { "title": "팁 문화", "description": "아이슬란드는 팁을 주지 않아도 됩니다. 요금에 서비스료가 들어 있습니다." }
  ],
  "souvenirs": [
    { "title": "로파페이사(울 스웨터)", "description": "아이슬란드 양털로 짠 전통 스웨터입니다. 손으로 뜬 제품은 비싸지만 따뜻하고 오래 입을 수 있습니다." },
    { "title": "아이슬란드 소금", "description": "바닷물을 지열로 졸여 만든 플레이크 소금은 가볍고 잘 상하지 않아 선물로 좋습니다." },
    { "title": "초콜릿", "description": "현지 초콜릿 브랜드의 감초 맛 초콜릿 등 아이슬란드에서만 파는 맛이 있습니다. 마트에서 사면 더 저렴합니다." },
    { "title": "퍼핀 기념품", "description": "아이슬란드를 대표하는 바닷새 퍼핀 모양의 인형, 열쇠고리, 머그잔이 인기입니다." }
  ],
  "market": [
    { "title": "슈퍼마켓", "description": "보누스(Bónus), 크로나(Krónan), 네토(Nettó)가 저렴합니다. 물가가 높아 장을 봐서 간단히 해 먹는 여행자가 많습니다. 시골은 마트가 드물고 일찍 닫으니 미리 사 두세요." },
    { "title": "술 사기", "description": "마트에서는 도수가 낮은 맥주만 팔고, 일반 술은 국영 주류 상점 빈부딘(Vínbúðin)에서 삽니다. 케플라비크 공항 도착층 면세점에서 사는 것이 가장 저렴합니다." },
    { "title": "약국", "description": "약국(Apótek)에서 기본 상비약을 살 수 있습니다. 시골에는 약국이 거의 없으니 평소 먹는 약은 챙겨 가세요." },
    { "title": "카드 결제", "description": "작은 가게까지 거의 모든 곳에서 카드를 받아 현금이 거의 필요 없습니다. 무인 주유소는 비밀번호(PIN) 4자리를 입력해야 하니 출발 전 카드사에 확인하세요." }
  ],
  "essentials": [
    { "title": "전기 어댑터", "description": "아이슬란드는 C·F 타입 콘센트(230V, 50Hz)를 써서 한국 플러그를 그대로 쓸 수 있습니다." },
    { "title": "렌터카와 도로 정보", "description": "대부분 렌터카로 다닙니다. 이름이 F로 시작하는 산악 도로는 사륜구동 차만 다닐 수 있고 여름에만 열립니다. 출발 전 도로 상황(umferdin.is)과 날씨(vedur.is)를 확인하세요. 2026년부터 모든 차량에 주행거리 요금(3.5톤 이하 차량 km당 6.95크로나)이 붙으니, 렌터카 요금에 포함되는지 계약할 때 확인하세요.", "sources": [{ "url": "https://www.althingi.is/lagas/nuna/2025100.html", "checked": "2026-11-30" }, { "url": "https://www.skatturinn.is/atvinnurekstur/skattar-og-gjold/kilometragjald/", "checked": "2026-11-30" }] },
    { "title": "방수·방풍 옷", "description": "여름에도 바람이 세고 비가 자주 와서 춥습니다. 방수 겉옷, 얇은 패딩, 모자와 장갑을 챙기고, 폭포 근처에서는 물보라에 젖으니 방수 신발이 좋습니다." },
    { "title": "여행자 보험", "description": "솅겐 지역 여행에는 의료비를 보장하는 여행자 보험을 권합니다. 렌터카는 자갈·모래 피해를 보장하는 보험도 함께 살펴보세요." },
    { "title": "여행경보 확인", "description": "출발 전 외교부 해외안전여행 누리집(0404.go.kr)에서 최신 여행경보와 안전 정보를 확인하세요. 현지 안전 정보와 화산 활동 소식은 safetravel.is에서 볼 수 있습니다." },
    { "title": "여행하기 좋은 시기", "description": "6월~8월은 해가 거의 지지 않아 하루를 길게 쓸 수 있고 산악 도로도 열립니다. 오로라는 밤이 긴 9월~3월에 맑은 날 볼 수 있지만, 겨울에는 눈보라로 도로가 자주 막히니 일정을 넉넉히 잡으세요." }
  ],
  "visa": [
    { "title": "무비자 입국 (솅겐 90일)", "description": "아이슬란드는 EU 회원국은 아니지만 솅겐 지역입니다. 한국인은 관광 목적으로 솅겐 지역 전체에서 180일 중 최대 90일까지 비자 없이 머물 수 있으며, 다른 솅겐 국가에서 머문 날도 함께 셉니다. 여권은 솅겐 지역을 떠나는 날로부터 3개월 이상 남아 있어야 하고 발급된 지 10년이 지나지 않아야 합니다. 입국 때 유럽 출입국 시스템(EES)에 지문과 얼굴 사진을 등록합니다. 사전 여행 허가(ETIAS)는 시행 전이며(시행되면 신청비 20유로, 18세 미만·70세 이상 면제) 출발 전 공식 사이트(travel-europe.europa.eu)에서 시행 여부를 확인하세요.", "sources": [{ "url": "https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/european-travel-information-authorisation-system_en", "checked": "2026-11-30" }, { "url": "https://home-affairs.ec.europa.eu/news/main-differences-between-ees-and-etias-what-travellers-need-know-2026-04-28_en", "checked": "2026-11-30" }, { "url": "https://home-affairs.ec.europa.eu/news/european-travel-authorisation-etias-will-cost-eur-20-2025-07-17_en", "checked": "2026-11-30" }] }
  ],
  "cities": [
    { "name": "Reykjavik", "nameKo": "레이캬비크" },
    { "name": "Vik", "nameKo": "비크" },
    { "name": "Hofn", "nameKo": "회픈" },
    { "name": "Akureyri", "nameKo": "아퀴레이리" }
  ],
  "phraseSet": "icelandic",
  "profile": {
    "capitalKo": "레이캬비크",
    "region": "Europe · Northern Europe",
    "regionKo": "유럽 · 북유럽",
    "population": 390000,
    "languagesKo": ["아이슬란드어"],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
