// slovenia 나라 정보. 규칙: src/data/CLAUDE.md (공식 출처만 · 고치면 reviewedAt 갱신)
import type { Destination } from "@/types/destination";

const country: Destination = {
  "slug": "slovenia",
  "countryCode": "si",
  "isoNumeric": 705,
  "center": { "lat": 46.06, "lng": 14.51 },
  "name": "슬로베니아",
  "nameEn": "Slovenia",
  "keywords": ["슬로베니아", "slovenia", "slovenija", "류블랴나", "ljubljana", "블레드", "bled", "블레드 호수", "포스토이나", "postojna", "피란", "piran"],
  "flag": "🇸🇮",
  "languageCode": "sl-SI",
  "summary": "알프스 호수와 동굴, 아드리아해 항구 마을을 가까이 잇는 슬로베니아 여행 가이드.",
  "currency": { "code": "EUR", "name": "유로", "symbol": "€" },
  "manners": [
    { "title": "인사", "description": "가게나 식당에 들어갈 때 '도베르 단(안녕하세요)', 나올 때 '흐발라(감사합니다)'라고 인사하면 좋아합니다." },
    { "title": "팁 문화", "description": "팁은 꼭 주지 않아도 되지만, 식당에서 서비스가 좋았다면 음식값의 5~10%쯤 남기거나 금액을 올려 냅니다." },
    { "title": "호수와 자연 보호", "description": "블레드·보힌 호수와 트리글라우 국립공원에서는 정해진 길로 다니고, 쓰레기는 모두 가져오세요. 드론은 허가 없이 날릴 수 없는 곳이 많습니다." },
    { "title": "동굴 관람", "description": "동굴 안은 일 년 내내 10도 안팎이라 여름에도 겉옷이 필요합니다. 슈코찬 동굴은 가이드와 함께 들어가는 동굴 안에서 사진을 찍을 수 없습니다." }
  ],
  "souvenirs": [
    { "title": "꿀과 벌통 그림", "description": "슬로베니아는 양봉이 유명합니다. 지역 꿀과, 벌통 앞판에 그리던 전통 그림을 담은 작은 나무판이 대표 기념품입니다." },
    { "title": "피란 소금", "description": "피란 근처 염전에서 옛 방식으로 만든 소금과 소금꽃은 가볍고 오래가 선물로 좋습니다." },
    { "title": "호박씨 기름", "description": "짙은 녹색의 호박씨 기름은 샐러드에 뿌려 먹는 슬로베니아 특산품입니다. 액체류는 위탁 수하물에 넣으세요." },
    { "title": "와인", "description": "슬로베니아는 작은 와이너리가 많아 한국에서 보기 어려운 와인을 살 수 있습니다." }
  ],
  "market": [
    { "title": "슈퍼마켓", "description": "메르카토르(Mercator), 스파르(Spar), 호퍼(Hofer), 리들(Lidl)에서 물, 과일, 과자를 저렴하게 살 수 있습니다. 일요일에는 쉬거나 일찍 닫는 곳이 많습니다." },
    { "title": "드러그스토어", "description": "dm 같은 드러그스토어에서 유럽 화장품, 선크림, 생활용품을 살 수 있습니다." },
    { "title": "약국", "description": "약국(Lekarna)에서 기본 상비약을 살 수 있습니다. 녹색 십자 간판을 찾으세요." },
    { "title": "류블랴나 중앙시장", "description": "류블랴나 대성당 옆 중앙시장에서 과일, 치즈, 꿀을 살 수 있습니다. 봄부터 가을까지 금요일에는 근처 광장에 먹거리 장터(오픈 키친)가 열립니다." }
  ],
  "essentials": [
    { "title": "전기 어댑터", "description": "슬로베니아는 C·F 타입 콘센트(230V, 50Hz)를 써서 한국 플러그를 그대로 쓸 수 있습니다." },
    { "title": "고속도로 전자 비네트", "description": "고속도로를 달리려면 전자 비네트(e-vinjeta)가 있어야 합니다. 슬로베니아에서 빌린 차는 보통 들어 있지만 받을 때 확인하고, 다른 나라에서 차를 몰고 오면 공식 사이트(evinjeta.dars.si)에서 미리 사세요." },
    { "title": "류블랴나 버스", "description": "류블랴나 시내버스는 현금을 받지 않습니다. 비자·마스터 카드를 단말기에 대거나 교통카드(Urbana)를 쓰세요. 90분 안에 갈아탈 때 추가 요금이 없는 것은 교통카드뿐입니다. 구시가는 걸어서 다니기 충분합니다.", "sources": [{ "url": "https://www.lpp.si/wp-content/uploads/2026/08/Shema-nocnih-linij-LPP_junij-2026.pdf", "checked": "2026-11-30" }] },
    { "title": "여행자 보험", "description": "솅겐 지역 여행에는 의료비를 보장하는 여행자 보험을 권합니다." },
    { "title": "여행경보 확인", "description": "출발 전 외교부 해외안전여행 누리집(0404.go.kr)에서 최신 여행경보와 안전 정보를 확인하세요." },
    { "title": "여행하기 좋은 시기", "description": "5월~6월, 9월이 날씨가 좋고 덜 붐빕니다. 7~8월은 블레드 호수와 해안 마을에 사람이 많습니다. 12월에는 류블랴나에 크리스마스 장식과 장터가 열립니다." }
  ],
  "visa": [
    { "title": "무비자 입국 (솅겐 90일)", "description": "한국인은 관광 목적으로 솅겐 지역 전체에서 180일 중 최대 90일까지 비자 없이 머물 수 있으며, 다른 솅겐 국가에서 머문 날도 함께 셉니다. 여권은 솅겐 지역을 떠나는 날로부터 3개월 이상 남아 있어야 하고 발급된 지 10년이 지나지 않아야 합니다. 입국 때 유럽 출입국 시스템(EES)에 지문과 얼굴 사진을 등록합니다. 사전 여행 허가(ETIAS)는 시행 전이며(시행되면 신청비 20유로, 18세 미만·70세 이상 면제) 출발 전 공식 사이트(travel-europe.europa.eu)에서 시행 여부를 확인하세요.", "sources": [{ "url": "https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/european-travel-information-authorisation-system_en", "checked": "2026-11-30" }, { "url": "https://home-affairs.ec.europa.eu/news/main-differences-between-ees-and-etias-what-travellers-need-know-2026-04-28_en", "checked": "2026-11-30" }, { "url": "https://home-affairs.ec.europa.eu/news/european-travel-authorisation-etias-will-cost-eur-20-2025-07-17_en", "checked": "2026-11-30" }] }
  ],
  "cities": [
    { "name": "Ljubljana", "nameKo": "류블랴나" },
    { "name": "Bled", "nameKo": "블레드" },
    { "name": "Piran", "nameKo": "피란" },
    { "name": "Maribor", "nameKo": "마리보르" }
  ],
  "phraseSet": "slovenian",
  "profile": {
    "capitalKo": "류블랴나",
    "region": "Europe · Southern Europe",
    "regionKo": "유럽 · 남유럽",
    "population": 2130000,
    "languagesKo": ["슬로베니아어"],
    "drivingSide": "right"
  },
  "reviewedAt": "2026-11-30"
};

export default country;
