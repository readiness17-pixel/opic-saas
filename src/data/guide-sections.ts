import type { GuideSection } from "@/types/guide";

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: "describe",
    label: "묘사",
    intro: {
      title: "묘사 (Describe) — 마스터 프레임",
      flow: "① Hook (한 줄 소개) → ② 위치/외관 → ③ 내부 디테일 2~3가지 → ④ 분위기/느낌 → ⑤ 왜 좋은지 (개인 감정)",
    },
    groups: [
      {
        label: "🏠 집/거주지",
        items: [
          {
            en: "Tell me about your home. What does it look like? How many rooms does it have?",
            ko: "집을 묘사해주세요.",
            steps: [
              { n: 1, label: "Hook — 집 유형 한 줄", detail: "아파트/원룸/주택 + 위치 한마디" },
              { n: 2, label: "외관/위치", detail: "몇 층인지, 주변에 뭐가 있는지 (편의점, 공원, 지하철역)" },
              { n: 3, label: "내부 구조", detail: "방 수, 거실, 부엌 등 구체 묘사. 좋아하는 공간 하나 강조" },
              { n: 4, label: "분위기", detail: "채광, 뷰, 조용한지 등 감각적 묘사" },
              { n: 5, label: "개인 감정", detail: "이 집의 가장 좋은 점 + 앞으로 바꾸고 싶은 것" },
            ],
            vocab: [
              { eng: "cozy", kor: "아늑한" },
              { eng: "spacious", kor: "넓은" },
              { eng: "well-lit / bright", kor: "채광 좋은" },
              { eng: "walking distance from", kor: "~에서 걸어갈 수 있는 거리" },
              { eng: "high-rise apartment", kor: "고층 아파트" },
              { eng: "fully furnished", kor: "가구가 다 갖춰진" },
            ],
            example:
              "I live in a cozy two-bedroom apartment on the 12th floor, right next to Guro Digital Station. What I love most is the living room — it gets tons of natural light in the morning, which honestly makes such a difference when I'm working from home.",
          },
          {
            en: "Describe the neighborhood where you live. What's around your house?",
            ko: "동네를 묘사해주세요.",
            steps: [
              { n: 1, label: "동네 이름 + 분위기", detail: "번화한지, 주택가인지, 어떤 느낌인지" },
              { n: 2, label: "주변 시설", detail: "카페, 마트, 공원, 지하철역 등 구체적으로 2~3개" },
              { n: 3, label: "가장 좋은 점", detail: "편리함, 분위기, 접근성 등" },
              { n: 4, label: "아쉬운 점 or 변화", detail: "최근 변한 것 or 바꿨으면 하는 것" },
            ],
            vocab: [
              { eng: "residential area", kor: "주택가" },
              { eng: "bustling / lively", kor: "활기찬" },
              { eng: "within walking distance", kor: "도보 거리" },
              { eng: "convenient location", kor: "편리한 위치" },
              { eng: "has been gentrified", kor: "젠트리피케이션됐다" },
            ],
            example:
              "My neighborhood is this really lively area near Guro Digital Complex. There's a huge mall just a five-minute walk away, and tons of little restaurants and cafes lining the streets.",
          },
          {
            en: "What is your favorite room in your house and why?",
            ko: "집에서 가장 좋아하는 방은?",
            steps: [
              { n: 1, label: "어떤 방인지 바로 답", detail: "내 방/거실/서재 등" },
              { n: 2, label: "구체 묘사", detail: "가구, 인테리어, 분위기" },
              { n: 3, label: "그 방에서 하는 것", detail: "일, 휴식, 취미 등" },
              { n: 4, label: "왜 좋은지", detail: "개인적 이유 + 감정" },
            ],
            vocab: [
              { eng: "my personal space", kor: "나만의 공간" },
              { eng: "wind down / unwind", kor: "긴장을 풀다" },
              { eng: "decorated with", kor: "~로 꾸며진" },
              { eng: "I feel most at ease", kor: "가장 편안함을 느끼다" },
            ],
            example:
              "Hands down, my favorite room is my bedroom. It's where I wind down after a long day. I've got this small desk by the window where I do most of my personal projects, and the warm lighting just makes everything feel so calm.",
          },
        ],
      },
      {
        label: "🏢 직장/회사",
        items: [
          {
            en: "Tell me about the company you work for. What does your company do?",
            ko: "다니는 회사에 대해 말해주세요.",
            steps: [
              { n: 1, label: "회사명 + 업종", detail: "어떤 분야의 회사인지" },
              { n: 2, label: "규모/위치", detail: "몇 명, 어디 위치" },
              { n: 3, label: "본인 역할", detail: "어떤 팀, 무슨 일을 하는지" },
              { n: 4, label: "좋은 점/느낌", detail: "회사 문화, 동료, 보람 등" },
            ],
            vocab: [
              { eng: "I'm in charge of", kor: "~를 담당하고 있다" },
              { eng: "specialize in", kor: "~를 전문으로 하다" },
              { eng: "startup / small-sized company", kor: "스타트업 / 소규모 회사" },
              { eng: "collaborative culture", kor: "협업 문화" },
              { eng: "I've been with the company for", kor: "~에서 ~년째 근무중" },
            ],
            example:
              'I work at a small AI-focused company called Speechlog. We specialize in big data analysis using AI technology. There are about 13 of us, so it\'s a pretty tight-knit team where everyone wears multiple hats.',
          },
          {
            en: "Describe your workplace. What does your office look like?",
            ko: "사무실 환경을 묘사해주세요.",
            steps: [
              { n: 1, label: "사무실 위치/형태", detail: "공유 오피스, 자체 사무실 등" },
              { n: 2, label: "내부 묘사", detail: "좌석 배치, 회의실, 분위기" },
              { n: 3, label: "가장 좋아하는 공간", detail: "쉬는 공간, 창가 등" },
              { n: 4, label: "전반적 느낌", detail: "분위기가 어떤지" },
            ],
            vocab: [
              { eng: "open floor plan", kor: "개방형 사무실" },
              { eng: "standing desk", kor: "스탠딩 데스크" },
              { eng: "break room / lounge", kor: "휴게실" },
              { eng: "quiet / focused atmosphere", kor: "조용하고 집중된 분위기" },
            ],
            example:
              "Our office has an open floor plan, so there are no cubicles — just desks lined up side by side. We have a small meeting room with a whiteboard that we use for brainstorming sessions.",
          },
        ],
      },
      {
        label: "🎬 영화/공연",
        items: [
          {
            en: "Describe your favorite movie theater. What do you like about it?",
            ko: "좋아하는 영화관을 묘사해주세요.",
            steps: [
              { n: 1, label: "이름/위치", detail: "구체적인 극장 이름과 위치" },
              { n: 2, label: "외관/내부", detail: "규모, 좌석, 스크린 사이즈" },
              { n: 3, label: "특별한 점", detail: "리클라이너, 음식, IMAX 등" },
              { n: 4, label: "왜 좋은지", detail: "접근성, 경험, 가격 등" },
            ],
            vocab: [
              { eng: "recliner seats", kor: "리클라이너 좌석" },
              { eng: "surround sound", kor: "서라운드 사운드" },
              { eng: "the screen is massive", kor: "스크린이 엄청 크다" },
              { eng: "state-of-the-art", kor: "최첨단의" },
            ],
            example:
              "My go-to theater is the CGV at Yeongdeungpo Times Square. It has this massive IMAX screen — seriously, the biggest I've ever seen — and the recliner seats make it feel like you're watching from your own living room.",
          },
          {
            en: "What kinds of movies do you like? Describe your favorite genre.",
            ko: "어떤 장르를 좋아하나요?",
            steps: [
              { n: 1, label: "장르 바로 답", detail: "액션, 스릴러, 로맨스, 다큐 등" },
              { n: 2, label: "이유 + 예시", detail: "구체적 영화 제목 1~2개 언급" },
              { n: 3, label: "무엇이 끌리는지", detail: "스토리, 연출, 감정 등 깊이 있게" },
              { n: 4, label: "최근 본 것 연결", detail: "자연스럽게 최근 경험과 연결" },
            ],
            vocab: [
              { eng: "I'm a huge fan of", kor: "~의 엄청난 팬이다" },
              { eng: "plot twist", kor: "반전" },
              { eng: "edge-of-your-seat", kor: "앉은 자리에서 몸을 앞으로 기울이게 하는" },
              { eng: "thought-provoking", kor: "생각하게 만드는" },
              { eng: "cinematography", kor: "영상미" },
            ],
            example:
              "I'm a huge fan of thrillers. There's something about that edge-of-your-seat tension that I find really addictive. I especially love ones with unexpected plot twists — like, the kind where your jaw literally drops.",
          },
        ],
      },
      {
        label: "🎵 음악",
        items: [
          {
            en: "What kind of music do you like? Who is your favorite musician?",
            ko: "어떤 음악을 좋아하나요?",
            steps: [
              { n: 1, label: "장르/가수 바로 답", detail: "" },
              { n: 2, label: "왜 좋아하는지", detail: "가사, 멜로디, 분위기 등" },
              { n: 3, label: "언제 듣는지", detail: "출퇴근, 운동, 잠들기 전 등" },
              { n: 4, label: "에피소드 하나", detail: "콘서트 가는 이야기 등 연결" },
            ],
            vocab: [
              { eng: "catchy melody", kor: "중독성 있는 멜로디" },
              { eng: "lyrics resonate with me", kor: "가사가 공감된다" },
              { eng: "upbeat / mellow", kor: "신나는 / 잔잔한" },
              { eng: "on repeat", kor: "반복 재생" },
            ],
            example:
              "I mostly listen to R&B and indie music. The mellow vibes really help me relax after work. Lately I've had this one album on repeat — the lyrics just really resonate with where I am in life right now.",
          },
        ],
      },
      {
        label: "💪 운동/헬스",
        items: [
          {
            en: "Describe the place where you usually exercise.",
            ko: "운동하는 장소를 묘사해주세요.",
            steps: [
              { n: 1, label: "장소 종류 + 위치", detail: "헬스장/공원/집 등" },
              { n: 2, label: "시설 묘사", detail: "장비, 공간, 분위기" },
              { n: 3, label: "좋은 점", detail: "접근성, 깨끗함, 사람 등" },
              { n: 4, label: "느낌/루틴 연결", detail: "운동하면 기분이 어떤지" },
            ],
            vocab: [
              { eng: "treadmill / elliptical", kor: "런닝머신 / 일립티컬" },
              { eng: "free weights section", kor: "프리웨이트 구역" },
              { eng: "well-maintained", kor: "관리가 잘 된" },
              { eng: "24/7 gym", kor: "24시간 헬스장" },
            ],
            example:
              "I go to a small 24/7 gym that's literally a two-minute walk from my apartment. It's nothing fancy, but it has everything I need — a decent free weights section, a couple of treadmills, and it's never too crowded.",
          },
        ],
      },
      {
        label: "✈️ 여행",
        items: [
          {
            en: "Describe your favorite travel destination.",
            ko: "좋아하는 여행지를 묘사해주세요.",
            steps: [
              { n: 1, label: "장소 이름 + 언제 갔는지", detail: "" },
              { n: 2, label: "환경/풍경 묘사", detail: "자연, 건물, 거리 분위기" },
              { n: 3, label: "거기서 한 것", detail: "활동 2~3가지" },
              { n: 4, label: "왜 좋았는지", detail: "감정, 추억, 다시 가고 싶은 이유" },
            ],
            vocab: [
              { eng: "breathtaking scenery", kor: "숨 막히는 풍경" },
              { eng: "off the beaten path", kor: "잘 알려지지 않은" },
              { eng: "picture-perfect", kor: "그림같이 완벽한" },
              { eng: "I fell in love with", kor: "~에 반했다" },
              { eng: "must-visit destination", kor: "꼭 가봐야 할 곳" },
            ],
            example:
              "My all-time favorite destination is Jeju Island. The scenery is just breathtaking — from the volcanic landscape to the turquoise coastline. I fell in love with it the moment I got there, and I've been back three times since.",
          },
        ],
      },
      {
        label: "☕ 카페/맛집",
        items: [
          {
            en: "Describe your favorite cafe.",
            ko: "좋아하는 카페를 묘사해주세요.",
            steps: [
              { n: 1, label: "이름 + 위치", detail: "" },
              { n: 2, label: "인테리어/분위기", detail: "조명, 색상, 좌석 스타일" },
              { n: 3, label: "주문하는 메뉴", detail: "" },
              { n: 4, label: "왜 자주 가는지", detail: "개인적 이유" },
            ],
            vocab: [
              { eng: "hidden gem", kor: "숨겨진 보석같은 곳" },
              { eng: "minimalist interior", kor: "미니멀 인테리어" },
              { eng: "ambient music", kor: "잔잔한 배경 음악" },
              { eng: "my go-to order", kor: "늘 시키는 메뉴" },
            ],
            example:
              "There's this hidden gem called 'Mellow Pages' right by my office. It has this beautiful minimalist interior with wooden furniture and warm lighting. My go-to order is an oat milk latte — they make it perfectly every time.",
          },
        ],
      },
      {
        label: "📱 기술 / 📚 독서 / 🛍️ 쇼핑",
        items: [
          {
            en: "Describe the technology or device you use the most.",
            ko: "가장 많이 사용하는 전자기기는?",
            steps: [
              { n: 1, label: "기기 종류", detail: "노트북, 스마트폰, 태블릿 등" },
              { n: 2, label: "스펙/외관", detail: "브랜드, 사이즈, 색상" },
              { n: 3, label: "주 용도", detail: "업무, SNS, 영상 등" },
              { n: 4, label: "왜 중요한지", detail: "일상에서의 역할" },
            ],
            vocab: [
              { eng: "can't live without", kor: "없으면 못 산다" },
              { eng: "high-resolution display", kor: "고해상도 디스플레이" },
              { eng: "multitask", kor: "멀티태스킹하다" },
              { eng: "battery life", kor: "배터리 수명" },
            ],
            example:
              "Honestly, I can't live without my laptop. I use it for literally everything — work, research, even streaming shows at night. It's a lightweight model with great battery life, which is perfect since I work from cafes a lot.",
          },
          {
            en: "What kind of books do you like? Favorite author?",
            ko: "어떤 책을 좋아하나요?",
            steps: [
              { n: 1, label: "장르 + 소개", detail: "" },
              { n: 2, label: "왜 그 장르인지", detail: "" },
              { n: 3, label: "최근 읽은 책", detail: "간단히 내용 + 느낌" },
              { n: 4, label: "독서 습관 연결", detail: "언제 어디서 읽는지" },
            ],
            vocab: [
              { eng: "page-turner", kor: "손에서 놓을 수 없는 책" },
              { eng: "self-help / non-fiction", kor: "자기계발 / 논픽션" },
              { eng: "I couldn't put it down", kor: "내려놓을 수 없었다" },
              { eng: "It gave me a new perspective", kor: "새로운 관점을 줬다" },
            ],
            example:
              "I'm really into self-help and business books. I find them super practical — like, I can actually apply what I read to my daily work. The last book I read was about building habits, and I couldn't put it down.",
          },
          {
            en: "Describe the store or shopping mall you visit the most.",
            ko: "가장 자주 가는 매장/쇼핑몰은?",
            steps: [
              { n: 1, label: "이름 + 위치", detail: "" },
              { n: 2, label: "규모/구조", detail: "몇 층, 어떤 매장들, 푸드코트 등" },
              { n: 3, label: "주로 사는 것", detail: "" },
              { n: 4, label: "왜 거기 가는지", detail: "접근성, 가격, 분위기" },
            ],
            vocab: [
              { eng: "department store", kor: "백화점" },
              { eng: "browse around", kor: "둘러보다" },
              { eng: "on sale / on discount", kor: "세일 중" },
              { eng: "window shopping", kor: "아이쇼핑" },
            ],
            example:
              "I usually go to the Lotte Mall near my place. It's massive — like five floors of shops, a huge food court on the top floor, and even a movie theater. I mostly go there to browse around and grab coffee.",
          },
        ],
      },
    ],
  },
  {
    id: "routine",
    label: "루틴/습관",
    intro: {
      title: "루틴/습관 (Routine) — 마스터 프레임",
      flow: "① 빈도/시간 (Usually / Every day) → ② 순서대로 설명 (First → Then → After that) → ③ 가끔 다르게 하는 것 → ④ 왜 이 루틴이 좋은지",
    },
    groups: [
      {
        label: "🏠 일상/집",
        items: [
          {
            en: "What do you usually do at home on weekdays?",
            ko: "평일 집에서 보통 뭐 하나요?",
            steps: [
              { n: 1, label: "퇴근 후 첫 활동", detail: "옷 갈아입기, 씻기 등" },
              { n: 2, label: "저녁 루틴", detail: "식사, TV, 운동, 독서 등" },
              { n: 3, label: "잠들기 전", detail: "SNS, 음악, 스킨케어 등" },
              { n: 4, label: "주말과 다른 점 or 느낌", detail: "" },
            ],
            vocab: [
              { eng: "the first thing I do is", kor: "제일 먼저 하는 건" },
              { eng: "I tend to", kor: "~하는 편이다" },
              { eng: "binge-watch", kor: "몰아보기하다" },
              { eng: "call it a night", kor: "잠자리에 든다" },
            ],
            example:
              'On weekdays, the first thing I do when I get home is change into something comfortable. Then I usually heat up some dinner and catch up on YouTube while I eat. After that, I might read for a bit or just scroll through social media before calling it a night.',
          },
          {
            en: "What's your responsibility at home? How do you keep it clean?",
            ko: "집에서 맡은 역할은?",
            steps: [
              { n: 1, label: "주 역할", detail: "청소, 설거지, 빨래 등" },
              { n: 2, label: "빈도", detail: "매일/주 1회 등" },
              { n: 3, label: "방법", detail: "로봇청소기, 분리수거 등 구체적" },
              { n: 4, label: "느낌", detail: "귀찮지만 보람 있다 등" },
            ],
            vocab: [
              { eng: "do the dishes / laundry", kor: "설거지/빨래 하다" },
              { eng: "vacuum / mop", kor: "청소기 돌리다 / 걸레 질하다" },
              { eng: "take out the trash", kor: "쓰레기 버리다" },
              { eng: "sort the recycling", kor: "분리수거하다" },
            ],
            example:
              "I'm mainly in charge of doing the dishes and taking out the recycling. I also vacuum the apartment once a week — I actually have a robot vacuum now, which is a total lifesaver.",
          },
        ],
      },
      {
        label: "🏢 직장",
        items: [
          {
            en: "Describe a typical day at work.",
            ko: "직장에서의 하루를 설명해주세요.",
            steps: [
              { n: 1, label: "출근 시간/방법", detail: "" },
              { n: 2, label: "오전 업무", detail: "이메일 확인, 회의 등" },
              { n: 3, label: "점심 + 오후", detail: "" },
              { n: 4, label: "퇴근 전 마무리 + 느낌", detail: "" },
            ],
            vocab: [
              { eng: "commute to work", kor: "출퇴근하다" },
              { eng: "check my inbox", kor: "메일함 확인" },
              { eng: "attend a meeting", kor: "회의에 참석하다" },
              { eng: "wrap up / finish up", kor: "마무리하다" },
              { eng: "juggle multiple tasks", kor: "여러 업무를 동시에 처리하다" },
            ],
            example:
              "I usually get to the office around 9. The first thing I do is check my inbox and go over my to-do list. Mornings are usually packed with meetings, and I spend the afternoon working on research and reports. I try to wrap up by 6, but honestly, it depends on the workload.",
          },
        ],
      },
      {
        label: "🎬 영화 / 💪 운동 / ✈️ 여행 / ☕ 카페 / 🛍️ 쇼핑",
        items: [
          {
            en: "What do you usually do when you go to the movies?",
            ko: "영화 보러 갈 때 보통 뭐 하나요?",
            steps: [
              { n: 1, label: "영화 고르기", detail: "앱/리뷰/친구 추천" },
              { n: 2, label: "도착 전", detail: "예매, 간식 사기 등" },
              { n: 3, label: "보는 중", detail: "어디 앉는지, 팝콘 등" },
              { n: 4, label: "끝나고", detail: "리뷰 나누기, 식사 등" },
            ],
            vocab: [
              { eng: "book tickets in advance", kor: "미리 예매하다" },
              { eng: "grab popcorn", kor: "팝콘 사다" },
              { eng: "sit in the back row", kor: "뒷줄에 앉다" },
              { eng: "discuss the movie over dinner", kor: "저녁 먹으며 영화 이야기하다" },
            ],
            example:
              "Usually I check the ratings on an app first, then book tickets online to get good seats. I always grab a combo — popcorn and a drink — and I prefer sitting in the back row for the best view. After the movie, my friends and I usually grab dinner and talk about the movie.",
          },
          {
            en: "Walk me through your typical exercise routine.",
            ko: "운동 루틴을 설명해주세요.",
            steps: [
              { n: 1, label: "빈도/시간", detail: "주 몇 회, 아침/저녁" },
              { n: 2, label: "워밍업", detail: "" },
              { n: 3, label: "본 운동", detail: "구체적 종목" },
              { n: 4, label: "쿨다운 + 효과", detail: "" },
            ],
            vocab: [
              { eng: "warm up / stretch", kor: "워밍업 / 스트레칭" },
              { eng: "cool down", kor: "쿨다운" },
              { eng: "cardio / strength training", kor: "유산소 / 근력 운동" },
              { eng: "push through", kor: "버텨내다" },
            ],
            example:
              "I try to work out about three to four times a week, usually in the evening. I start with a 10-minute warm-up on the treadmill, then move on to strength training — mostly upper body one day, lower body the next. I always end with some stretching to cool down.",
          },
          {
            en: "What do you usually do to prepare for a trip?",
            ko: "여행 준비로 보통 뭐 하나요?",
            steps: [
              { n: 1, label: "리서치", detail: "블로그, 유튜브, 앱으로 조사" },
              { n: 2, label: "예약", detail: "숙소, 교통, 맛집 등" },
              { n: 3, label: "짐 싸기", detail: "체크리스트, 필수품" },
              { n: 4, label: "출발 전", detail: "마지막 확인" },
            ],
            vocab: [
              { eng: "do research", kor: "조사하다" },
              { eng: "book a hotel / flight", kor: "호텔/항공편 예약" },
              { eng: "pack my bags", kor: "짐을 싸다" },
              { eng: "make an itinerary", kor: "일정표를 만들다" },
              { eng: "travel light", kor: "짐을 가볍게 하다" },
            ],
            example:
              "I'm the type who plans everything in advance. First, I do a ton of research on YouTube and travel blogs. Then I book the flights and hotel — I always compare prices on different apps. The night before, I pack my bags using a checklist I made, and I try to travel light.",
          },
          {
            en: "What do you normally do when you go to a cafe?",
            ko: "카페에 가면 보통 뭐 하나요?",
            steps: [
              { n: 1, label: "언제/얼마나 자주 가는지", detail: "" },
              { n: 2, label: "주문하는 것", detail: "" },
              { n: 3, label: "하는 것", detail: "작업, 수다, 독서 등" },
              { n: 4, label: "왜 카페인지", detail: "집보다 나은 이유 등" },
            ],
            vocab: [
              { eng: "grab a coffee", kor: "커피 한 잔하다" },
              { eng: "get some work done", kor: "일을 좀 하다" },
              { eng: "catch up with friends", kor: "친구와 이야기 나누다" },
              { eng: "people-watch", kor: "사람 구경하다" },
            ],
            example:
              "I go to cafes pretty much every weekend. I usually order an iced americano and find a quiet corner to get some work done on my laptop. Sometimes I go with a friend and we just catch up over coffee for a couple of hours.",
          },
          {
            en: "What are your shopping habits?",
            ko: "쇼핑 습관은 어떤가요?",
            steps: [
              { n: 1, label: "온라인 vs 오프라인", detail: "" },
              { n: 2, label: "빈도/주로 사는 것", detail: "" },
              { n: 3, label: "어떻게 고르는지", detail: "리뷰, 비교, 세일 등" },
              { n: 4, label: "최근 산 것", detail: "구체적 예시" },
            ],
            vocab: [
              { eng: "compare prices", kor: "가격 비교하다" },
              { eng: "read reviews", kor: "리뷰를 읽다" },
              { eng: "impulse buy", kor: "충동구매" },
              { eng: "add to cart", kor: "장바구니에 담다" },
            ],
            example:
              "I'm mostly an online shopper — I find it way more convenient. Before I buy anything, I always read reviews and compare prices across different apps. I'll admit I've made a few impulse buys, especially during sales events.",
          },
        ],
      },
    ],
  },
  {
    id: "experience",
    label: "경험",
    intro: {
      title: "경험 (Experience) — 마스터 프레임 [AL 핵심!]",
      flow: "① 배경 설정 (When/Where/Who) → ② 전개 (What happened) → ③ 위기/반전 (Complication) → ④ 해결 (Resolution) → ⑤ 교훈/현재 연결 (Lesson / Since then)",
    },
    groups: [
      {
        label: "🎬 영화 / ✈️ 여행 / 🏢 직장 / 🏠 집",
        items: [
          {
            en: "Tell me about the most memorable movie you've seen recently.",
            ko: "최근 본 가장 기억에 남는 영화는?",
            steps: [
              { n: 1, label: "영화 제목 + 언제 봤는지", detail: "" },
              { n: 2, label: "간단히 줄거리", detail: "스포일러 없이 2~3문장" },
              { n: 3, label: "인상 깊었던 장면", detail: "구체적으로" },
              { n: 4, label: "느낀 점 + 추천 여부", detail: "" },
            ],
            vocab: [
              { eng: "it blew my mind", kor: "충격적이었다" },
              { eng: "I was on the edge of my seat", kor: "긴장이 돼서 몸이 앞으로 기울었다" },
              { eng: "it hit close to home", kor: "개인적으로 와닿았다" },
              { eng: "I'd highly recommend it", kor: "강력 추천한다" },
            ],
            example:
              "A few weeks ago, I watched this Korean thriller. Without giving too much away, it's about a man who discovers something shocking about his past. There's this one scene that completely blew my mind — I literally gasped out loud in the theater. It hit really close to home for me, and I'd highly recommend it to anyone who loves a good mystery.",
          },
          {
            en: "Tell me about the most memorable trip you've ever taken.",
            ko: "가장 기억에 남는 여행은?",
            steps: [
              { n: 1, label: "언제/어디/누구와", detail: "" },
              { n: 2, label: "기대했던 것", detail: "" },
              { n: 3, label: "예상 못한 일", detail: "날씨, 길 잃음, 맛집 발견 등" },
              { n: 4, label: "어떻게 해결/즐겼는지", detail: "" },
              { n: 5, label: "그 여행이 남긴 것", detail: "교훈, 추억, 사진 등" },
            ],
            vocab: [
              { eng: "it turned out to be", kor: "결국 ~로 밝혀졌다" },
              { eng: "a blessing in disguise", kor: "전화위복" },
              { eng: "spontaneous decision", kor: "즉흥적인 결정" },
              { eng: "the highlight of the trip", kor: "여행의 하이라이트" },
            ],
            example:
              "A couple of years ago, I went on a solo trip to Busan. I'd planned this whole itinerary, but on the first day, it started pouring rain. So I just wandered into this tiny local seafood place I'd never heard of — and it turned out to be the best meal of the entire trip. It was a total blessing in disguise.",
          },
          {
            en: "Have you ever had a problem while traveling? How did you deal with it?",
            ko: "여행 중 문제가 생긴 적 있나요?",
            steps: [
              { n: 1, label: "언제/어디서", detail: "" },
              { n: 2, label: "무슨 문제", detail: "교통, 숙소, 분실 등" },
              { n: 3, label: "처음 느낀 감정", detail: "당황, 불안 등" },
              { n: 4, label: "어떻게 해결", detail: "" },
              { n: 5, label: "교훈", detail: "" },
            ],
            vocab: [
              { eng: "panicked at first", kor: "처음엔 패닉했다" },
              { eng: "figured it out", kor: "해결했다" },
              { eng: "missed the train/flight", kor: "기차/비행기를 놓쳤다" },
              { eng: "lesson learned", kor: "교훈을 얻었다" },
            ],
            example:
              "Oh, this one time I missed my KTX train to Busan because I got the departure time mixed up. I totally panicked at first, but then I figured out I could take the next one for a small fee. Lesson learned — I always double-check my tickets now.",
          },
          {
            en: "Tell me about a memorable or challenging project at work.",
            ko: "직장에서 기억에 남는 프로젝트는?",
            steps: [
              { n: 1, label: "프로젝트 개요", detail: "뭘 했는지" },
              { n: 2, label: "어려웠던 점", detail: "마감, 기술, 소통 등" },
              { n: 3, label: "어떻게 극복", detail: "" },
              { n: 4, label: "결과 + 성장", detail: "" },
            ],
            vocab: [
              { eng: "tight deadline", kor: "빡빡한 마감" },
              { eng: "went through trial and error", kor: "시행착오를 겪었다" },
              { eng: "pulled it off", kor: "해냈다" },
              { eng: "it pushed me out of my comfort zone", kor: "안전 지대 밖으로 나가게 했다" },
            ],
            example:
              "Last year I was assigned to lead a competitive analysis report for a new product. The deadline was incredibly tight — just one week. I went through a lot of trial and error, but I pulled it off. That project really pushed me out of my comfort zone and taught me how to work under pressure.",
          },
          {
            en: "Have you had problems with furniture or appliances?",
            ko: "가구/가전 문제 경험은?",
            steps: [
              { n: 1, label: "언제/무슨 가구", detail: "" },
              { n: 2, label: "무슨 문제", detail: "고장, 파손, 오배송 등" },
              { n: 3, label: "대처 방법", detail: "AS, 셀프수리, 교환 등" },
              { n: 4, label: "결과 + 느낀 점", detail: "" },
            ],
            vocab: [
              { eng: "broke down / malfunctioned", kor: "고장 났다" },
              { eng: "called customer service", kor: "고객센터에 전화했다" },
              { eng: "got it replaced / fixed", kor: "교체/수리 받았다" },
              { eng: "under warranty", kor: "보증기간 내" },
            ],
            example:
              "Last summer, my air conditioner broke down right in the middle of a heatwave. It was unbearable. I called customer service and luckily it was still under warranty, so they sent a technician the next day. But those two nights without AC? I'll never forget them.",
          },
        ],
      },
    ],
  },
  {
    id: "compare",
    label: "비교/변화",
    intro: {
      title: "비교/변화 (Compare) — 마스터 프레임",
      flow: "① 과거 상황 (Back then...) → ② 현재 상황 (Nowadays...) → ③ 변화 원인 (The biggest reason is...) → ④ 개인 의견 + 미래 전망",
    },
    groups: [
      {
        label: "📱 기술 / 🎬 여가 / 🏠 주거 / 🛍️ 쇼핑",
        items: [
          {
            en: "How has technology changed the way people live?",
            ko: "기술이 삶을 어떻게 변화시켰나요?",
            steps: [
              { n: 1, label: "과거", detail: "기술 없던 시절 어떤 느낌인지" },
              { n: 2, label: "현재", detail: "스마트폰, AI, 앱 등" },
              { n: 3, label: "구체적 예시", detail: "본인 경험과 연결" },
              { n: 4, label: "의견 + 미래", detail: "긍정적/부정적 + 앞으로" },
            ],
            vocab: [
              { eng: "revolutionized", kor: "혁신시켰다" },
              { eng: "at your fingertips", kor: "손끝에서 (쉽게 접근 가능)" },
              { eng: "can't imagine life without", kor: "~없는 삶을 상상할 수 없다" },
              { eng: "double-edged sword", kor: "양날의 검" },
            ],
            example:
              "Back when I was in school, we had to go to the library just to look something up. Now, everything is literally at your fingertips. Technology has completely revolutionized the way we work, communicate, and even shop. But I think it's a bit of a double-edged sword — we're more connected but also more distracted.",
          },
          {
            en: "How has the way people watch movies changed?",
            ko: "영화 보는 방식이 어떻게 변했나요?",
            steps: [
              { n: 1, label: "과거", detail: "극장, VHS, DVD" },
              { n: 2, label: "현재", detail: "넷플릭스, OTT, 스마트폰" },
              { n: 3, label: "개인 경험", detail: "본인의 변화" },
              { n: 4, label: "의견", detail: "좋은 점/아쉬운 점" },
            ],
            vocab: [
              { eng: "streaming platforms", kor: "스트리밍 플랫폼" },
              { eng: "on-demand", kor: "원하는 때에" },
              { eng: "the whole experience of", kor: "~의 전체 경험" },
              { eng: "nothing beats", kor: "~를 이길 수 없다" },
            ],
            example:
              "When I was a kid, going to the movies was a big event — you'd plan your whole day around it. Now with streaming platforms, people binge-watch entire series on their phones. Personally, I still love going to the theater because nothing beats that big screen experience.",
          },
          {
            en: "How has your home changed compared to your childhood?",
            ko: "어릴 때 집과 지금은 어떻게 달라요?",
            steps: [
              { n: 1, label: "어릴 때 집", detail: "유형, 크기, 동네" },
              { n: 2, label: "지금 집", detail: "유형, 크기, 동네" },
              { n: 3, label: "가장 큰 차이", detail: "가전, 인테리어, 분위기" },
              { n: 4, label: "느낌", detail: "" },
            ],
            vocab: [
              { eng: "grew up in", kor: "~에서 자랐다" },
              { eng: "compared to", kor: "~와 비교하면" },
              { eng: "downsized / upgraded", kor: "줄였다 / 업그레이드했다" },
              { eng: "nostalgic", kor: "향수를 느끼는" },
            ],
            example:
              "I grew up in a pretty big house in a quiet suburban area with a yard. Now I live in a compact apartment in the city. The biggest difference is the space, obviously, but I actually prefer my current place because everything is so convenient. Still, sometimes I feel nostalgic for those big open spaces.",
          },
          {
            en: "How have shopping habits changed in your country?",
            ko: "쇼핑 습관이 어떻게 변했나요?",
            steps: [
              { n: 1, label: "과거", detail: "시장, 백화점, 현금" },
              { n: 2, label: "현재", detail: "앱, 당일배송, 리뷰 문화" },
              { n: 3, label: "구체적 예시", detail: "본인 경험" },
              { n: 4, label: "의견", detail: "" },
            ],
            vocab: [
              { eng: "brick-and-mortar store", kor: "오프라인 매장" },
              { eng: "same-day delivery", kor: "당일 배송" },
              { eng: "shifted to online", kor: "온라인으로 이동했다" },
              { eng: "convenience over everything", kor: "무엇보다 편리함" },
            ],
            example:
              "Shopping in Korea has shifted dramatically to online. Back then, people would spend weekends at department stores. Now, you can order anything on your phone and get same-day delivery. I think convenience is driving everything — people just don't want to leave the house if they don't have to.",
          },
        ],
      },
    ],
  },
  {
    id: "roleplay",
    label: "롤플레이",
    intro: {
      title: "롤플레이 (Role Play) — 마스터 프레임",
      flow: "【질문형】 인사 → 상황 설명 → 질문 3~4개 → 감사 마무리\n【문제해결형】 인사 → 문제 설명 → 감정 표현 → 대안 2~3개 → 요청/마무리",
    },
    groups: [
      {
        label: "📞 전화 문의 (질문 3~4개)",
        items: [
          {
            en: "Call the gym and ask 3-4 questions to sign up.",
            ko: "헬스장 등록 전화",
            steps: [
              { n: 1, label: "인사 + 목적", detail: "Hi, I'm interested in signing up for a membership." },
              { n: 2, label: "Q1 — 가격/플랜", detail: "What kind of membership plans do you offer?" },
              { n: 3, label: "Q2 — 이용시간", detail: "What are your hours of operation?" },
              { n: 4, label: "Q3 — 시설", detail: "Do you have a personal training program?" },
              { n: 5, label: "감사 마무리", detail: "That's really helpful. I'll stop by this week!" },
            ],
            vocab: [
              { eng: "membership fee / monthly plan", kor: "회원비 / 월 플랜" },
              { eng: "trial session", kor: "체험 수업" },
              { eng: "cancellation policy", kor: "해지 정책" },
              { eng: "Are there any promotions?", kor: "프로모션 있나요?" },
            ],
            example:
              "Hi, I'm calling because I'm interested in signing up for a gym membership. I have a few questions. First, what kind of monthly plans do you offer? And is there a trial session I could try before committing? Also, what are your hours — are you open on holidays? Great, thanks so much for the info!",
          },
          {
            en: "Call a travel agency and ask 3-4 questions about a trip.",
            ko: "여행사에 전화해서 여행 관련 질문",
            steps: [
              { n: 1, label: "인사 + 목적", detail: "Hi, I'm planning a trip with a friend and had some questions." },
              { n: 2, label: "Q1 — 목적지/패키지", detail: "Do you have any package deals for Jeju?" },
              { n: 3, label: "Q2 — 가격/포함사항", detail: "What's included in the price?" },
              { n: 4, label: "Q3 — 취소 정책", detail: "What's your cancellation policy?" },
              { n: 5, label: "마무리", detail: "I'll discuss it with my friend and get back to you." },
            ],
            vocab: [
              { eng: "package deal", kor: "패키지 상품" },
              { eng: "What's included?", kor: "뭐가 포함돼 있나요?" },
              { eng: "refund policy", kor: "환불 정책" },
              { eng: "get back to you", kor: "다시 연락드리겠습니다" },
            ],
            example:
              "Hi there, I'm planning a trip with a friend to Jeju this summer. Do you have any package deals that include flights and hotels? And could you tell me what's included in the price — like, are meals or tours part of it? Also, what's the cancellation policy in case something comes up? Perfect, let me talk to my friend and I'll get back to you.",
          },
          {
            en: "Call a restaurant to make a reservation and ask questions.",
            ko: "식당 예약 전화",
            steps: [
              { n: 1, label: "인사 + 목적", detail: "Hi, I'd like to make a reservation for this Saturday." },
              { n: 2, label: "Q1 — 날짜/인원", detail: "Do you have availability for 6 people?" },
              { n: 3, label: "Q2 — 메뉴", detail: "Do you have a set menu or course option?" },
              { n: 4, label: "Q3 — 특별 요청", detail: "Is there a private room available?" },
              { n: 5, label: "마무리", detail: "Thank you so much!" },
            ],
            vocab: [
              { eng: "availability", kor: "자리 여부" },
              { eng: "set menu / course meal", kor: "세트 메뉴 / 코스 요리" },
              { eng: "private room / VIP room", kor: "프라이빗룸" },
              { eng: "dietary restrictions", kor: "식이 제한" },
            ],
            example:
              "Hi, I'd like to make a reservation for this Saturday evening — there'll be about 6 of us. Do you have any availability around 7 PM? Also, do you offer a course meal option? And one more thing — do you have a private room we could use? It's actually a birthday dinner. Thanks so much!",
          },
        ],
      },
      {
        label: "⚠️ 문제 해결 (상황 대처)",
        items: [
          {
            en: "Your trip is unavailable. Call your friend with 2-3 alternatives.",
            ko: "여행이 취소됨. 친구에게 대안 제시.",
            steps: [
              { n: 1, label: "상황 설명", detail: "Hey, so I just got a call from the travel agency..." },
              { n: 2, label: "감정 표현", detail: "I was SO disappointed when I heard this." },
              { n: 3, label: "대안 1", detail: "We could try a different date." },
              { n: 4, label: "대안 2", detail: "Or we could switch to a different destination." },
              { n: 5, label: "마무리", detail: "Let me know what you think!" },
            ],
            vocab: [
              { eng: "something came up", kor: "일이 생겼다" },
              { eng: "Unfortunately", kor: "불행히도" },
              { eng: "How about we...?", kor: "우리 ~하는 건 어때?" },
              { eng: "alternatively", kor: "대안으로" },
              { eng: "Let me know what works for you", kor: "뭐가 괜찮은지 알려줘" },
            ],
            example:
              "Hey, so I just heard back from the travel agency and unfortunately our Jeju trip isn't available for those dates anymore. I was SO bummed when I heard this. But here's what I'm thinking — we could either push it back to the following weekend, or we could switch it up and go to Gangneung instead. What do you think?",
          },
          {
            en: "You got the wrong coffee. Contact the shop and resolve it.",
            ko: "커피 주문이 잘못됨. 해결.",
            steps: [
              { n: 1, label: "인사 + 문제 설명", detail: "Excuse me, I think there's been a mix-up with my order." },
              { n: 2, label: "구체적 상황", detail: "I ordered X but received Y." },
              { n: 3, label: "감정 (공손)", detail: "I'm not trying to make a big deal, but..." },
              { n: 4, label: "해결 요청", detail: "Could I get the correct one / a refund?" },
              { n: 5, label: "마무리", detail: "Thanks, I appreciate it." },
            ],
            vocab: [
              { eng: "There's been a mix-up", kor: "혼선이 있었다" },
              { eng: "This isn't what I ordered", kor: "제가 주문한 게 아니에요" },
              { eng: "Could you remake it?", kor: "다시 만들어주실 수 있나요?" },
              { eng: "I'd appreciate it", kor: "감사하겠습니다" },
            ],
            example:
              "Excuse me, I'm sorry to bother you, but I think there's been a mix-up with my order. I ordered an iced oat milk latte, but this seems like a regular hot latte. Would it be possible to get the right one? I'm not in a rush, so no worries if it takes a minute. Thanks so much!",
          },
          {
            en: "You can't meet your friend. Call and suggest alternatives.",
            ko: "약속을 못 감. 대안 제시.",
            steps: [
              { n: 1, label: "사과 + 이유", detail: "Hey, I'm really sorry but something came up..." },
              { n: 2, label: "감정", detail: "I feel terrible about this." },
              { n: 3, label: "대안 1", detail: "Could we reschedule to tomorrow?" },
              { n: 4, label: "대안 2", detail: "Or I could meet you a bit later today." },
              { n: 5, label: "마무리", detail: "Again, I'm really sorry." },
            ],
            vocab: [
              { eng: "something urgent came up", kor: "급한 일이 생겼다" },
              { eng: "I feel terrible about", kor: "~에 대해 정말 미안하다" },
              { eng: "reschedule", kor: "일정을 변경하다" },
              { eng: "make it up to you", kor: "벌충할 것" },
            ],
            example:
              "Hey, I'm so sorry but something urgent came up at work and I don't think I can make it at 6. I feel terrible about canceling last minute. Would it work if we pushed it to 8 instead? Or if today doesn't work anymore, how about we do lunch tomorrow? I'll make it up to you, I promise.",
          },
        ],
      },
    ],
  },
  {
    id: "sudden",
    label: "돌발주제",
    intro: {
      title: "돌발 주제 — 당황하지 않는 법",
      flow: '핵심: 모르는 주제가 나왔을 때 → ① 한국 상황을 일반적으로 설명 → ② 본인 경험 연결 → ③ 의견/감정 추가\n땜빵 연결: "That reminds me of..." / "Actually, in Korea..." / "From my experience..."',
    },
    groups: [
      {
        label: "🌦️ 날씨/계절 / 🎎 명절 / 🚌 대중교통 / ♻️ 재활용 / 🏥 건강",
        items: [
          {
            en: "Tell me about the weather and seasons in your country.",
            ko: "한국의 날씨와 계절",
            steps: [
              { n: 1, label: "4계절 소개", detail: "" },
              { n: 2, label: "좋아하는 계절 + 이유", detail: "" },
              { n: 3, label: "그 계절에 하는 것", detail: "" },
              { n: 4, label: "관련 에피소드 연결", detail: "지난 여름/겨울 등" },
            ],
            vocab: [
              { eng: "four distinct seasons", kor: "뚜렷한 4계절" },
              { eng: "humid / muggy", kor: "습한 / 후덥지근한" },
              { eng: "cherry blossoms", kor: "벚꽃" },
              { eng: "monsoon season", kor: "장마철" },
              { eng: "crisp autumn air", kor: "상쾌한 가을 공기" },
            ],
            example:
              "Korea has four very distinct seasons, which I actually love. Spring is gorgeous with all the cherry blossoms, summer gets really hot and humid with monsoon season, fall has this beautiful crisp air, and winter can be freezing but the snow is pretty. My favorite is definitely fall.",
          },
          {
            en: "Tell me about a holiday or festival in your country.",
            ko: "한국의 명절/축제",
            steps: [
              { n: 1, label: "명절 이름 + 시기", detail: "설날/추석 등" },
              { n: 2, label: "뭘 하는지", detail: "음식, 가족 모임, 전통" },
              { n: 3, label: "본인 경험", detail: "올해/작년 명절" },
              { n: 4, label: "느낌/의미", detail: "" },
            ],
            vocab: [
              { eng: "Lunar New Year / Chuseok", kor: "설날 / 추석" },
              { eng: "family gathering", kor: "가족 모임" },
              { eng: "traditional dishes", kor: "전통 음식" },
              { eng: "pay respects to ancestors", kor: "조상에게 절을 올리다" },
            ],
            example:
              "One of the biggest holidays in Korea is Chuseok — it's kind of like Korean Thanksgiving. Families get together, prepare traditional dishes like songpyeon, and pay respects to their ancestors. Last Chuseok, my whole family gathered at my grandparents' place in the countryside, and it was really heartwarming.",
          },
          {
            en: "Describe the public transportation in your country.",
            ko: "한국의 대중교통",
            steps: [
              { n: 1, label: "종류", detail: "지하철, 버스, KTX 등" },
              { n: 2, label: "장점", detail: "편리함, 가격, 빈도" },
              { n: 3, label: "본인이 주로 이용하는 것", detail: "" },
              { n: 4, label: "아쉬운 점 or 에피소드", detail: "" },
            ],
            vocab: [
              { eng: "well-connected / efficient", kor: "잘 연결된 / 효율적인" },
              { eng: "affordable", kor: "저렴한" },
              { eng: "transfer (between lines)", kor: "환승" },
              { eng: "rush hour / packed", kor: "출퇴근 시간 / 만원인" },
            ],
            example:
              "Korea's public transportation is honestly one of the best in the world. The subway system is super efficient and affordable — you can get pretty much anywhere in Seoul for just a couple of dollars. I take it every day for my commute. The only downside is rush hour — it gets incredibly packed.",
          },
          {
            en: "How do people in your country recycle?",
            ko: "한국의 재활용 시스템",
            steps: [
              { n: 1, label: "시스템 설명", detail: "분리수거, 종량제 봉투" },
              { n: 2, label: "분류 방법", detail: "플라스틱, 종이, 일반 등" },
              { n: 3, label: "본인 경험", detail: "처음에 헷갈렸던 것 등" },
              { n: 4, label: "느낌/의견", detail: "효과적인지, 불편한 점" },
            ],
            vocab: [
              { eng: "sort the recycling", kor: "분리수거하다" },
              { eng: "designated bags", kor: "지정 봉투" },
              { eng: "environmentally conscious", kor: "환경 의식 있는" },
              { eng: "food waste bin", kor: "음식물 쓰레기통" },
            ],
            example:
              "Korea takes recycling really seriously. We have to sort everything — plastics, paper, glass, metal — and put them out on specific days. We also use these paid designated garbage bags, and there's a separate bin for food waste. It seemed overwhelming at first, but now it's just part of my routine.",
          },
          {
            en: "Tell me about a time you went to the hospital.",
            ko: "병원 가본 경험",
            steps: [
              { n: 1, label: "언제/왜", detail: "감기, 부상, 건강검진 등" },
              { n: 2, label: "병원 경험", detail: "대기, 진료, 분위기" },
              { n: 3, label: "결과", detail: "처방, 치료 등" },
              { n: 4, label: "느낀 점", detail: "한국 의료 시스템에 대한 의견" },
            ],
            vocab: [
              { eng: "make an appointment", kor: "예약하다" },
              { eng: "waiting room", kor: "대기실" },
              { eng: "prescription", kor: "처방전" },
              { eng: "health insurance", kor: "건강보험" },
              { eng: "got diagnosed with", kor: "~으로 진단받았다" },
            ],
            example:
              "Last winter, I came down with a really bad cold that wouldn't go away, so I finally went to a clinic near my office. The doctor prescribed some medicine, and within a few days I was back to normal. What surprised me was how quick and affordable it was — health insurance in Korea covers a lot.",
          },
        ],
      },
    ],
  },
];
