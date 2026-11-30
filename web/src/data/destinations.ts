// 나라 정보 목록 (화면·지구본·검색 순서). 나라마다 src/data/countries/<slug>.ts 를 고친다.
// 규칙: src/data/CLAUDE.md. 새 나라는 파일을 만들고 여기에 한 줄 추가한다.
import type { Destination } from "@/types/destination";
import southKorea from "./countries/south-korea.ts";
import japan from "./countries/japan.ts";
import france from "./countries/france.ts";
import spain from "./countries/spain.ts";
import unitedStates from "./countries/united-states.ts";
import italy from "./countries/italy.ts";
import turkey from "./countries/turkey.ts";
import mexico from "./countries/mexico.ts";
import unitedKingdom from "./countries/united-kingdom.ts";
import germany from "./countries/germany.ts";
import greece from "./countries/greece.ts";
import austria from "./countries/austria.ts";
import china from "./countries/china.ts";
import canada from "./countries/canada.ts";
import hungary from "./countries/hungary.ts";
import switzerland from "./countries/switzerland.ts";
import netherlands from "./countries/netherlands.ts";
import portugal from "./countries/portugal.ts";
import philippines from "./countries/philippines.ts";
import vietnam from "./countries/vietnam.ts";
import australia from "./countries/australia.ts";
import thailand from "./countries/thailand.ts";
import taiwan from "./countries/taiwan.ts";
import hongKong from "./countries/hong-kong.ts";
import singapore from "./countries/singapore.ts";
import malaysia from "./countries/malaysia.ts";
import indonesia from "./countries/indonesia.ts";
import russia from "./countries/russia.ts";
import newZealand from "./countries/new-zealand.ts";
import guam from "./countries/guam.ts";
import mongolia from "./countries/mongolia.ts";
import czechRepublic from "./countries/czech-republic.ts";
import unitedArabEmirates from "./countries/united-arab-emirates.ts";
import laos from "./countries/laos.ts";
import macau from "./countries/macau.ts";
import saipan from "./countries/saipan.ts";
import croatia from "./countries/croatia.ts";
import uzbekistan from "./countries/uzbekistan.ts";
import iceland from "./countries/iceland.ts";
import belgium from "./countries/belgium.ts";
import finland from "./countries/finland.ts";
import slovenia from "./countries/slovenia.ts";

export const destinations: Destination[] = [
  southKorea,
  japan,
  france,
  spain,
  unitedStates,
  italy,
  turkey,
  mexico,
  unitedKingdom,
  germany,
  greece,
  austria,
  china,
  canada,
  hungary,
  switzerland,
  netherlands,
  portugal,
  philippines,
  vietnam,
  australia,
  thailand,
  taiwan,
  hongKong,
  singapore,
  malaysia,
  indonesia,
  russia,
  newZealand,
  guam,
  mongolia,
  czechRepublic,
  unitedArabEmirates,
  laos,
  macau,
  saipan,
  croatia,
  uzbekistan,
  iceland,
  belgium,
  finland,
  slovenia,
];
