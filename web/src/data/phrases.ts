// 기존 사이트 데이터(js/data)에서 변환함. 이제 이 파일을 직접 수정한다.
import type { Phrase } from "@/types/destination";

export const phraseSets = {
  "korean": [
    {
      "source": "안녕하세요",
      "pronunciation": "안녕하세요",
      "meaning": "안녕하세요."
    },
    {
      "source": "감사합니다",
      "pronunciation": "감사합니다",
      "meaning": "감사합니다."
    },
    {
      "source": "죄송합니다",
      "pronunciation": "죄송합니다",
      "meaning": "죄송합니다."
    },
    {
      "source": "이거 얼마예요?",
      "pronunciation": "이거 얼마예요?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "화장실이 어디예요?",
      "pronunciation": "화장실이 어디예요?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "이것 좀 보여주세요",
      "pronunciation": "이것 좀 보여주세요",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "체크인 하려고 합니다",
      "pronunciation": "체크인 하려고 합니다",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "체크아웃은 몇 시인가요?",
      "pronunciation": "체크아웃은 몇 시인가요?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "japanese": [
    {
      "source": "こんにちは",
      "pronunciation": "곤니치와",
      "meaning": "안녕하세요."
    },
    {
      "source": "ありがとうございます",
      "pronunciation": "아리가또 고자이마스",
      "meaning": "감사합니다."
    },
    {
      "source": "すみません",
      "pronunciation": "스미마센",
      "meaning": "죄송합니다."
    },
    {
      "source": "これはいくらですか?",
      "pronunciation": "코레와 이쿠라 데스카?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "トイレはどこですか?",
      "pronunciation": "토이레와 도코 데스카?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "これをみせてください",
      "pronunciation": "코레오 미세테 쿠다사이",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "チェックインをお願いします",
      "pronunciation": "체크인오 오네가이시마스",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "チェックアウトは何時ですか?",
      "pronunciation": "체크아우토와 난지데스카?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "french": [
    {
      "source": "Bonjour",
      "pronunciation": "봉주르",
      "meaning": "안녕하세요."
    },
    {
      "source": "Merci",
      "pronunciation": "메르시",
      "meaning": "감사합니다."
    },
    {
      "source": "Désolé",
      "pronunciation": "데졸레",
      "meaning": "죄송합니다."
    },
    {
      "source": "C'est combien ?",
      "pronunciation": "쎄 꽁비엉?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "Où sont les toilettes ?",
      "pronunciation": "우 송 레 뚜알레?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "Je peux voir ça ?",
      "pronunciation": "주 푸 브와 사?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "Je voudrais faire l'enregistrement",
      "pronunciation": "주 부드레 페르 랑레지스트르망",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "À quelle heure est le check-out ?",
      "pronunciation": "아 켈 뢰르 에 르 체크아웃?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "spanish": [
    {
      "source": "Hola",
      "pronunciation": "올라",
      "meaning": "안녕하세요."
    },
    {
      "source": "Gracias",
      "pronunciation": "그라시아스",
      "meaning": "감사합니다."
    },
    {
      "source": "Lo siento",
      "pronunciation": "로 시엔토",
      "meaning": "죄송합니다."
    },
    {
      "source": "¿Cuánto cuesta esto?",
      "pronunciation": "콴또 쿠에스타 에스토?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "¿Dónde está el baño?",
      "pronunciation": "돈데 에스타 엘 바뇨?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "¿Puedo ver esto?",
      "pronunciation": "푸에도 베르 에스토?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "Quisiera hacer el check-in",
      "pronunciation": "키시에라 아세르 엘 체크인",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "¿A qué hora es el check-out?",
      "pronunciation": "아 케 오라 에스 엘 체크아웃?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "english": [
    {
      "source": "Hello",
      "pronunciation": "헬로우",
      "meaning": "안녕하세요."
    },
    {
      "source": "Thank you",
      "pronunciation": "땡큐",
      "meaning": "감사합니다."
    },
    {
      "source": "I'm sorry",
      "pronunciation": "암 쏘리",
      "meaning": "죄송합니다."
    },
    {
      "source": "How much is this?",
      "pronunciation": "하우 머치 이즈 디스?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "Where is the restroom?",
      "pronunciation": "웨어 이즈 더 레스트룸?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "Can I see this?",
      "pronunciation": "캔 아이 시 디스?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "I'd like to check in",
      "pronunciation": "아이드 라이크 투 체크 인",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "What time is checkout?",
      "pronunciation": "왓 타임 이즈 체크아웃?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "italian": [
    {
      "source": "Buongiorno",
      "pronunciation": "본조르노",
      "meaning": "안녕하세요."
    },
    {
      "source": "Grazie",
      "pronunciation": "그라찌에",
      "meaning": "감사합니다."
    },
    {
      "source": "Mi dispiace",
      "pronunciation": "미 디스피아체",
      "meaning": "죄송합니다."
    },
    {
      "source": "Quanto costa questo?",
      "pronunciation": "콴또 코스타 쿠에스토?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "Dov'è il bagno?",
      "pronunciation": "도베 일 바뇨?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "Posso vedere questo?",
      "pronunciation": "포소 베데레 쿠에스토?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "Vorrei fare il check-in",
      "pronunciation": "보레이 파레 일 체크인",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "A che ora è il check-out?",
      "pronunciation": "아 케 오라 에 일 체크아웃?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "turkish": [
    {
      "source": "Merhaba",
      "pronunciation": "메르하바",
      "meaning": "안녕하세요."
    },
    {
      "source": "Teşekkür ederim",
      "pronunciation": "테셰쾨르 에데림",
      "meaning": "감사합니다."
    },
    {
      "source": "Özür dilerim",
      "pronunciation": "오쥬르 딜레림",
      "meaning": "죄송합니다."
    },
    {
      "source": "Bu ne kadar?",
      "pronunciation": "부 네 카다르?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "Tuvalet nerede?",
      "pronunciation": "투발렛 네레데?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "Bunu görebilir miyim?",
      "pronunciation": "부누 괴레빌리르 미임?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "Giriş yapmak istiyorum",
      "pronunciation": "기리시 얍막 이스티요룸",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "Çıkış saati kaç?",
      "pronunciation": "치키시 사아티 카치?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "german": [
    {
      "source": "Hallo",
      "pronunciation": "할로",
      "meaning": "안녕하세요."
    },
    {
      "source": "Danke schön",
      "pronunciation": "당크 쇤",
      "meaning": "감사합니다."
    },
    {
      "source": "Es tut mir leid",
      "pronunciation": "에스 투트 미어 라잇",
      "meaning": "죄송합니다."
    },
    {
      "source": "Wie viel kostet das?",
      "pronunciation": "비 필 코스트 다스?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "Wo ist die Toilette?",
      "pronunciation": "보 이스트 디 토일레테?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "Kann ich das sehen?",
      "pronunciation": "칸 이히 다스 제엔?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "Ich möchte einchecken",
      "pronunciation": "이히 뫼흐테 아인체켄",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "Wann ist der Check-out?",
      "pronunciation": "반 이스트 데르 체크아웃?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "greek": [
    {
      "source": "Γεια σας",
      "pronunciation": "야 사스",
      "meaning": "안녕하세요."
    },
    {
      "source": "Ευχαριστώ",
      "pronunciation": "에프하리스또",
      "meaning": "감사합니다."
    },
    {
      "source": "Συγγνώμη",
      "pronunciation": "시그놈미",
      "meaning": "죄송합니다."
    },
    {
      "source": "Πόσο κοστίζει αυτό?",
      "pronunciation": "뽀소 코스티지 아프토?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "Πού είναι η τουαλέτα;",
      "pronunciation": "푸 이네 이 투알레타?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "Μπορώ να το δω αυτό?",
      "pronunciation": "보로 나 토 도 아프토?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "Θα ήθελα να κάνω check-in",
      "pronunciation": "타 이텔라 나 카노 체크인",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "Τι ώρα είναι το check-out?",
      "pronunciation": "티 오라 이네 토 체크아웃?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "chinese": [
    {
      "source": "你好",
      "pronunciation": "니하오",
      "meaning": "안녕하세요."
    },
    {
      "source": "谢谢",
      "pronunciation": "시에시에",
      "meaning": "감사합니다."
    },
    {
      "source": "对不起",
      "pronunciation": "뚜이부치",
      "meaning": "죄송합니다."
    },
    {
      "source": "这个多少钱?",
      "pronunciation": "쩌거 뚜어샤오 치엔?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "洗手间在哪里?",
      "pronunciation": "시쇼우지엔 짜이 날리?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "可以看看这个吗?",
      "pronunciation": "커이 칸칸 쩌거 마?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "我要办理入住",
      "pronunciation": "워 야오 반리 루주",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "退房时间是几点?",
      "pronunciation": "뚜이팡 스지엔 스 지디엔?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "hungarian": [
    {
      "source": "Jó napot",
      "pronunciation": "요 나포트",
      "meaning": "안녕하세요."
    },
    {
      "source": "Köszönöm",
      "pronunciation": "커쇠넴",
      "meaning": "감사합니다."
    },
    {
      "source": "Elnézést",
      "pronunciation": "엘네제스트",
      "meaning": "죄송합니다."
    },
    {
      "source": "Mennyibe kerül ez?",
      "pronunciation": "멘니베 케뤌 에즈?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "Hol van a mosdó?",
      "pronunciation": "홀 반 아 모스도?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "Megnézhetem ezt?",
      "pronunciation": "메그네즈헤템 에스트?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "Szeretnék bejelentkezni",
      "pronunciation": "세레트네크 베옐렌트케즈니",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "Mikor a kijelentkezés?",
      "pronunciation": "미코르 아 키옐렌트케제스?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "dutch": [
    {
      "source": "Hallo",
      "pronunciation": "할로",
      "meaning": "안녕하세요."
    },
    {
      "source": "Dank u wel",
      "pronunciation": "당크 우 벨",
      "meaning": "감사합니다."
    },
    {
      "source": "Sorry",
      "pronunciation": "소리",
      "meaning": "죄송합니다."
    },
    {
      "source": "Hoeveel kost dit?",
      "pronunciation": "후벨 코스트 딧?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "Waar is het toilet?",
      "pronunciation": "바르 이스 헤트 토일레트?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "Kan ik dit zien?",
      "pronunciation": "칸 이크 딧 진?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "Ik wil inchecken",
      "pronunciation": "이크 빌 인체켄",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "Hoe laat is de check-out?",
      "pronunciation": "후 라트 이스 더 체크아웃?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "portuguese": [
    {
      "source": "Olá",
      "pronunciation": "올라",
      "meaning": "안녕하세요."
    },
    {
      "source": "Obrigado",
      "pronunciation": "오브리가두",
      "meaning": "감사합니다."
    },
    {
      "source": "Desculpe",
      "pronunciation": "데스쿨페",
      "meaning": "죄송합니다."
    },
    {
      "source": "Quanto custa isso?",
      "pronunciation": "콴뚜 쿠스타 이소?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "Onde fica o banheiro?",
      "pronunciation": "온데 피카 우 반예이루?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "Posso ver isso?",
      "pronunciation": "포소 베르 이소?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "Gostaria de fazer check-in",
      "pronunciation": "고스타리아 데 파제르 체크인",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "Que horas é o check-out?",
      "pronunciation": "케 오라스 에 우 체크아웃?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "filipino": [
    {
      "source": "Kumusta",
      "pronunciation": "쿠무스타",
      "meaning": "안녕하세요."
    },
    {
      "source": "Salamat",
      "pronunciation": "살라맛",
      "meaning": "감사합니다."
    },
    {
      "source": "Paumanhin",
      "pronunciation": "파우만힌",
      "meaning": "죄송합니다."
    },
    {
      "source": "Magkano ito?",
      "pronunciation": "막카노 이토?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "Nasaan ang banyo?",
      "pronunciation": "나사안 앙 반요?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "Pwede ko ba makita ito?",
      "pronunciation": "푸에데 코 바 마키타 이토?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "Gusto ko mag-check in",
      "pronunciation": "구스토 코 막 체크 인",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "Anong oras ang check-out?",
      "pronunciation": "아농 오라스 앙 체크아웃?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "vietnamese": [
    {
      "source": "Xin chào",
      "pronunciation": "신 짜오",
      "meaning": "안녕하세요."
    },
    {
      "source": "Cảm ơn",
      "pronunciation": "깜 언",
      "meaning": "감사합니다."
    },
    {
      "source": "Xin lỗi",
      "pronunciation": "신 로이",
      "meaning": "죄송합니다."
    },
    {
      "source": "Cái này giá bao nhiêu?",
      "pronunciation": "까이 너이 자 바오 니우?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "Nhà vệ sinh ở đâu?",
      "pronunciation": "냐 베 신 어 다우?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "Tôi có thể xem cái này không?",
      "pronunciation": "또이 코 테 셈 까이 너이 콩?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "Tôi muốn làm thủ tục nhận phòng",
      "pronunciation": "또이 무온 람 투 투크 냔 폭",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "Giờ trả phòng là mấy giờ?",
      "pronunciation": "저 트라 폭 라 머이 저?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "thai": [
    {
      "source": "สวัสดี",
      "pronunciation": "사왓디",
      "meaning": "안녕하세요."
    },
    {
      "source": "ขอบคุณ",
      "pronunciation": "콥 쿤",
      "meaning": "감사합니다."
    },
    {
      "source": "ขอโทษ",
      "pronunciation": "코 토트",
      "meaning": "죄송합니다."
    },
    {
      "source": "อันนี้เท่าไหร่?",
      "pronunciation": "안 니 타오라이?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "ห้องน้ำอยู่ที่ไหน?",
      "pronunciation": "홍 남 유 티나이?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "ให้ดูอันนี้ได้ไหม?",
      "pronunciation": "하이 두 안 니 다이마이?",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "ต้องการเช็คอิน",
      "pronunciation": "동간 쳌 인",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "เช็คเอาท์กี่โมง?",
      "pronunciation": "쳌 아웃 기 몽?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "russian": [
    {
      "source": "Здравствуйте",
      "pronunciation": "즈드라스트부이쩨",
      "meaning": "안녕하세요."
    },
    {
      "source": "Спасибо",
      "pronunciation": "스빠씨바",
      "meaning": "감사합니다."
    },
    {
      "source": "Извините",
      "pronunciation": "이즈비니쩨",
      "meaning": "죄송합니다."
    },
    {
      "source": "Сколько это стоит?",
      "pronunciation": "스꼴까 에따 스또잇?",
      "meaning": "이거 얼마예요?"
    },
    {
      "source": "Где туалет?",
      "pronunciation": "그제 뚜알롓?",
      "meaning": "화장실이 어디예요?"
    },
    {
      "source": "Покажите это, пожалуйста",
      "pronunciation": "빠까쥐쩨 에따, 빠좔스따",
      "meaning": "이것 좀 보여주세요."
    },
    {
      "source": "Я хочу заселиться",
      "pronunciation": "야 하추 자셀리짜",
      "meaning": "체크인 하려고 합니다."
    },
    {
      "source": "Во сколько выезд?",
      "pronunciation": "바 스꼴까 븨예스트?",
      "meaning": "체크아웃은 몇 시인가요?"
    }
  ],
  "mongolian": [
    { "source": "Сайн байна уу?", "pronunciation": "사잉 배노?", "meaning": "안녕하세요." },
    { "source": "Баярлалаа", "pronunciation": "바이를라", "meaning": "감사합니다." },
    { "source": "Уучлаарай", "pronunciation": "오칠라래", "meaning": "죄송합니다." },
    { "source": "Энэ хэд вэ?", "pronunciation": "엔 헤드 웨?", "meaning": "이거 얼마예요?" },
    { "source": "Жорлон хаана байна вэ?", "pronunciation": "조를롱 한 배노 웨?", "meaning": "화장실이 어디예요?" },
    { "source": "Үүнийг үзүүлээч", "pronunciation": "우니그 우줄레치", "meaning": "이것 좀 보여주세요." },
    { "source": "Би захиалгатай", "pronunciation": "비 자히알가태", "meaning": "예약했어요. (체크인할게요)" },
    { "source": "Хэдэн цагт өрөөгөө өгөх вэ?", "pronunciation": "헤든 착트 우루구 우구흐 웨?", "meaning": "체크아웃은 몇 시인가요?" }
  ],
  "czech": [
    { "source": "Dobrý den", "pronunciation": "도브리 덴", "meaning": "안녕하세요." },
    { "source": "Děkuji", "pronunciation": "제꾸이", "meaning": "감사합니다." },
    { "source": "Promiňte", "pronunciation": "프로민테", "meaning": "죄송합니다." },
    { "source": "Kolik to stojí?", "pronunciation": "꼴릭 또 스또이?", "meaning": "이거 얼마예요?" },
    { "source": "Kde je toaleta?", "pronunciation": "그데 예 또알레따?", "meaning": "화장실이 어디예요?" },
    { "source": "Můžete mi to ukázat?", "pronunciation": "무제떼 미 또 우까잣?", "meaning": "이것 좀 보여주세요." },
    { "source": "Mám rezervaci", "pronunciation": "맘 레제르바찌", "meaning": "예약했어요. (체크인할게요)" },
    { "source": "V kolik je check-out?", "pronunciation": "프 꼴릭 예 체크아웃?", "meaning": "체크아웃은 몇 시인가요?" }
  ],
  "arabic": [
    { "source": "السلام عليكم", "pronunciation": "앗살라무 알라이쿰", "meaning": "안녕하세요." },
    { "source": "شكراً", "pronunciation": "슈크란", "meaning": "감사합니다." },
    { "source": "آسف", "pronunciation": "아시프", "meaning": "죄송합니다." },
    { "source": "بكم هذا؟", "pronunciation": "비캄 하다?", "meaning": "이거 얼마예요?" },
    { "source": "وين الحمام؟", "pronunciation": "웨인 일함맘?", "meaning": "화장실이 어디예요?" },
    { "source": "ممكن أشوف هذا؟", "pronunciation": "뭄킨 아슈프 하다?", "meaning": "이것 좀 보여주세요." },
    { "source": "عندي حجز", "pronunciation": "인디 하즈즈", "meaning": "예약했어요. (체크인할게요)" },
    { "source": "متى وقت الخروج؟", "pronunciation": "마타 와끄트 알쿠루즈?", "meaning": "체크아웃은 몇 시인가요?" }
  ],
  "lao": [
    { "source": "ສະບາຍດີ", "pronunciation": "싸바이디", "meaning": "안녕하세요." },
    { "source": "ຂອບໃຈ", "pronunciation": "컵짜이", "meaning": "감사합니다." },
    { "source": "ຂໍໂທດ", "pronunciation": "커톳", "meaning": "죄송합니다." },
    { "source": "ອັນນີ້ເທົ່າໃດ?", "pronunciation": "안니 타오다이?", "meaning": "이거 얼마예요?" },
    { "source": "ຫ້ອງນ້ຳຢູ່ໃສ?", "pronunciation": "형남 유 싸이?", "meaning": "화장실이 어디예요?" },
    { "source": "ຂໍເບິ່ງອັນນີ້ແດ່", "pronunciation": "커 븡 안니 대", "meaning": "이것 좀 보여주세요." },
    { "source": "ຂ້ອຍຈອງຫ້ອງໄວ້ແລ້ວ", "pronunciation": "커이 쩡 형 와이 래우", "meaning": "방을 예약했어요. (체크인할게요)" },
    { "source": "ເຊັກເອົ້າຈັກໂມງ?", "pronunciation": "첵아오 짝 몽?", "meaning": "체크아웃은 몇 시인가요?" }
  ],
  "croatian": [
    { "source": "Dobar dan", "pronunciation": "도바르 단", "meaning": "안녕하세요." },
    { "source": "Hvala", "pronunciation": "흐발라", "meaning": "감사합니다." },
    { "source": "Oprostite", "pronunciation": "오프로스티테", "meaning": "죄송합니다." },
    { "source": "Koliko košta?", "pronunciation": "콜리코 코슈타?", "meaning": "이거 얼마예요?" },
    { "source": "Gdje je toalet?", "pronunciation": "그디에 예 토알레트?", "meaning": "화장실이 어디예요?" },
    { "source": "Možete li mi ovo pokazati?", "pronunciation": "모제테 리 미 오보 포카자티?", "meaning": "이것 좀 보여주세요." },
    { "source": "Imam rezervaciju", "pronunciation": "이맘 레제르바치유", "meaning": "예약했어요. (체크인할게요)" },
    { "source": "U koliko sati je odjava?", "pronunciation": "우 콜리코 사티 예 오댜바?", "meaning": "체크아웃은 몇 시인가요?" }
  ],
  "uzbek": [
    { "source": "Assalomu alaykum", "pronunciation": "앗살로무 알라이쿰", "meaning": "안녕하세요." },
    { "source": "Rahmat", "pronunciation": "라흐맛", "meaning": "감사합니다." },
    { "source": "Kechirasiz", "pronunciation": "케치라시즈", "meaning": "죄송합니다." },
    { "source": "Bu qancha turadi?", "pronunciation": "부 칸차 투라디?", "meaning": "이거 얼마예요?" },
    { "source": "Hojatxona qayerda?", "pronunciation": "호자트호나 카예르다?", "meaning": "화장실이 어디예요?" },
    { "source": "Buni ko'rsating", "pronunciation": "부니 쿠르사팅", "meaning": "이것 좀 보여주세요." },
    { "source": "Men bron qilganman", "pronunciation": "멘 브론 킬간만", "meaning": "예약했어요. (체크인할게요)" },
    { "source": "Chiqish soat nechada?", "pronunciation": "치키시 소앗 네차다?", "meaning": "체크아웃은 몇 시인가요?" }
  ],
  "icelandic": [
    { "source": "Góðan daginn", "pronunciation": "고단 다인", "meaning": "안녕하세요." },
    { "source": "Takk fyrir", "pronunciation": "탁 피리르", "meaning": "감사합니다." },
    { "source": "Fyrirgefðu", "pronunciation": "피리르게브두", "meaning": "죄송합니다." },
    { "source": "Hvað kostar þetta?", "pronunciation": "크바드 코스타르 쎄타?", "meaning": "이거 얼마예요?" },
    { "source": "Hvar er klósettið?", "pronunciation": "크바르 에르 클로세티드?", "meaning": "화장실이 어디예요?" },
    { "source": "Má ég sjá þetta?", "pronunciation": "마우 예흐 시아우 쎄타?", "meaning": "이것 좀 보여주세요." },
    { "source": "Ég á pöntun", "pronunciation": "예흐 아우 푄툰", "meaning": "예약했어요. (체크인할게요)" },
    { "source": "Hvenær er útskráning?", "pronunciation": "크베나이르 에르 우트스크라우닝?", "meaning": "체크아웃은 몇 시인가요?" }
  ],
  "finnish": [
    { "source": "Hei", "pronunciation": "헤이", "meaning": "안녕하세요." },
    { "source": "Kiitos", "pronunciation": "키토스", "meaning": "감사합니다." },
    { "source": "Anteeksi", "pronunciation": "안테크시", "meaning": "죄송합니다." },
    { "source": "Paljonko tämä maksaa?", "pronunciation": "팔리온코 태매 막사?", "meaning": "이거 얼마예요?" },
    { "source": "Missä on vessa?", "pronunciation": "미쌔 온 베싸?", "meaning": "화장실이 어디예요?" },
    { "source": "Voisitteko näyttää tämän?", "pronunciation": "보이시테코 내위태 태맨?", "meaning": "이것 좀 보여주세요." },
    { "source": "Minulla on varaus", "pronunciation": "미눌라 온 바라우스", "meaning": "예약했어요. (체크인할게요)" },
    { "source": "Mihin aikaan on uloskirjautuminen?", "pronunciation": "미힌 아이칸 온 울로스키르야우투미넨?", "meaning": "체크아웃은 몇 시인가요?" }
  ],
  "slovenian": [
    { "source": "Dober dan", "pronunciation": "도베르 단", "meaning": "안녕하세요." },
    { "source": "Hvala", "pronunciation": "흐발라", "meaning": "감사합니다." },
    { "source": "Oprostite", "pronunciation": "오프로스티테", "meaning": "죄송합니다." },
    { "source": "Koliko stane?", "pronunciation": "콜리코 스타네?", "meaning": "이거 얼마예요?" },
    { "source": "Kje je stranišče?", "pronunciation": "크예 예 스트라니슈체?", "meaning": "화장실이 어디예요?" },
    { "source": "Mi lahko to pokažete?", "pronunciation": "미 라흐코 토 포카제테?", "meaning": "이것 좀 보여주세요." },
    { "source": "Imam rezervacijo", "pronunciation": "이맘 레제르바치요", "meaning": "예약했어요. (체크인할게요)" },
    { "source": "Ob kateri uri je odjava?", "pronunciation": "오브 카테리 우리 예 오댜바?", "meaning": "체크아웃은 몇 시인가요?" }
  ]
} satisfies Record<string, Phrase[]>;

export type PhraseSetKey = keyof typeof phraseSets;

