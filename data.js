/* ============================================================
   Tour Guide Master — 문제은행 · 학습 데이터
   - source: "ai"  = AI 생성 예상문제 (검수 필요)
             "past"= 실제 기출문제 (연도·회차 필수, 앱의 [설정·백업 > 문제은행]에서 등록)
   - answer: 1~4 (①~④)
   - 모든 샘플은 AI 생성 예상문제이며, 실제 기출문제는 포함하지 않았습니다.
   ============================================================ */
window.TGM_DATA = {
meta: {
  examDate: "2027-09-04",
  examDateNote: "임시 날짜입니다. 2027년 시행계획이 아직 공고되지 않았으니 Q-Net 공고 후 바꿔 주세요.",
  qnet: "https://www.q-net.or.kr",
  law: "https://www.law.go.kr",
  passInfo: [
    "필기: 매 과목 40점 이상, 배점 비율(국사 40%·관광자원해설 20%·관광법규 20%·관광학개론 20%)로 환산한 점수 60점 이상 (참고)",
    "면접: 평가 항목별 점수 합계 60% 이상 (참고)",
    "외국어 시험은 공인어학성적으로 대체합니다. 인정 시험과 기준 점수는 Q-Net 공고에서 확인하세요.",
    "위 기준은 참고용입니다. 접수 전에 반드시 Q-Net 시행계획 공고로 확인하세요."
  ]
},
subjects: [
  { id: "history",  name: "국사",        weight: 40, color: "#10b981" },
  { id: "resource", name: "관광자원해설", weight: 20, color: "#3b82f6" },
  { id: "law",      name: "관광법규",     weight: 20, color: "#f59e0b" },
  { id: "intro",    name: "관광학개론",   weight: 20, color: "#a855f7" }
],
units: [
  { id: "h1", subject: "history", title: "선사 시대와 고조선", notes: [
    { h: "구석기 시대", p: ["뗀석기 사용 (주먹도끼 — 연천 전곡리 유적)", "사냥·채집, 이동 생활, 동굴이나 막집에 거주"] },
    { h: "신석기 시대", p: ["간석기, 빗살무늬 토기", "농경 시작(조·피 등), 정착 생활과 움집", "가락바퀴·뼈바늘로 옷과 그물 제작"] },
    { h: "청동기 시대", p: ["비파형 동검, 민무늬 토기, 고인돌", "사유 재산과 계급 발생, 군장 등장"] },
    { h: "고조선", p: ["단군왕검이 건국했다고 전해지는 우리 역사 최초의 국가", "8조법 중 3개 조항이 전해짐", "위만 집권 이후 철기 문화 본격 수용", "기원전 108년 한(漢)의 침략으로 멸망"] }
  ]},
  { id: "h2", subject: "history", title: "삼국과 남북국 시대", notes: [
    { h: "고구려", p: ["소수림왕: 태학 설립, 율령 반포, 불교 수용", "광개토대왕: 대규모 영토 확장", "장수왕: 427년 평양 천도, 남진 정책"] },
    { h: "백제", p: ["근초고왕: 4세기 전성기", "무령왕: 22담로에 왕족 파견", "성왕: 사비 천도"] },
    { h: "신라", p: ["법흥왕: 율령 반포, 불교 공인", "진흥왕: 한강 유역 확보, 순수비 건립", "676년 나당 전쟁 승리로 삼국 통일 완성"] },
    { h: "통일신라와 발해", p: ["신문왕: 관료전 지급, 녹읍 폐지, 국학 설립", "원성왕: 독서삼품과 실시", "발해: 698년 대조영 건국, '해동성국'으로 불림"] }
  ]},
  { id: "h3", subject: "history", title: "고려", notes: [
    { h: "건국과 체제 정비", p: ["918년 왕건 건국, 936년 후삼국 통일", "광종: 노비안검법, 과거제(쌍기의 건의)", "성종: 최승로의 시무 28조 수용"] },
    { h: "문화유산", p: ["팔만대장경(재조대장경): 몽골 침입 때 조판, 합천 해인사 보관", "직지심체요절: 1377년 청주 흥덕사에서 금속활자로 인쇄, 현존 최고(最古) 금속활자본"] },
    { h: "고려 후기", p: ["공민왕: 반원 자주 개혁, 쌍성총관부 수복"] }
  ]},
  { id: "h4", subject: "history", title: "조선", notes: [
    { h: "건국과 세종", p: ["1392년 건국", "세종: 1443년 훈민정음 창제, 1446년 반포"] },
    { h: "전란과 수취 제도 개편", p: ["1592년 임진왜란", "광해군: 1608년 경기도에서 대동법 처음 실시", "영조: 균역법, 탕평책"] },
    { h: "정조", p: ["규장각 설치", "수원 화성 축조 (정약용의 거중기 활용)"] }
  ]},
  { id: "h5", subject: "history", title: "근현대", notes: [
    { h: "개항과 근대화", p: ["1876년 강화도 조약(조일수호조규): 최초의 근대적 조약이자 불평등 조약", "1894년 동학 농민 운동, 갑오개혁", "1897년 대한제국 선포"] },
    { h: "일제 강점기와 광복", p: ["1919년 3·1 운동, 대한민국 임시정부 수립(상하이)", "1945년 광복, 1948년 대한민국 정부 수립"] }
  ]},
  { id: "r1", subject: "resource", title: "조선의 궁궐", notes: [
    { h: "5대 궁궐과 정전", p: ["경복궁 — 근정전 (1395년 창건한 법궁)", "창덕궁 — 인정전 (후원, 1997년 세계유산)", "창경궁 — 명정전", "덕수궁 — 중화전 (석조전)", "경희궁 — 숭정전"] }
  ]},
  { id: "r2", subject: "resource", title: "유네스코 세계유산", notes: [
    { h: "우리나라 세계유산(주요)", p: ["1995: 석굴암·불국사, 해인사 장경판전, 종묘", "1997: 창덕궁, 수원 화성", "2000: 경주역사유적지구, 고창·화순·강화 고인돌 유적", "2007: 제주 화산섬과 용암동굴 (자연유산)", "2009: 조선왕릉 / 2010: 한국의 역사마을 하회와 양동", "2014: 남한산성 / 2015: 백제역사유적지구", "2018: 산사, 한국의 산지승원 / 2019: 한국의 서원", "2021: 한국의 갯벌 (자연유산) / 2023: 가야고분군"] },
    { h: "학습 팁", p: ["등재 목록은 매년 바뀔 수 있으니 시험 전 국가유산청·유네스코 자료로 최신 목록을 확인하세요."] }
  ]},
  { id: "r3", subject: "resource", title: "무형유산과 국가유산 제도", notes: [
    { h: "인류무형문화유산(일부)", p: ["종묘제례 및 종묘제례악(2001), 판소리(2003), 강릉단오제(2005)", "아리랑(2012), 김장 문화(2013), 한국의 탈춤(2022)"] },
    { h: "국가유산 체계", p: ["2024년 국가유산기본법 시행으로 '문화재' 대신 '국가유산' 체계 도입", "국가유산은 문화유산·자연유산·무형유산으로 구분", "2021년 11월부터 국보·보물 등의 지정번호를 공식 표기하지 않음"] }
  ]},
  { id: "l1", subject: "law", title: "관광기본법", notes: [
    { h: "목적 (제1조)", p: ["관광진흥의 방향과 시책에 관한 사항을 규정", "국제친선 증진, 국민경제와 국민복지 향상, 건전한 국민관광 발전 도모"] },
    { h: "학습 팁", p: ["조문 번호와 세부 내용은 개정될 수 있습니다. 국가법령정보센터(law.go.kr)의 현행 법령으로 확인하세요."] }
  ]},
  { id: "l2", subject: "law", title: "관광진흥법 — 관광사업", notes: [
    { h: "여행업 (2021년 개편)", p: ["종합여행업, 국내외여행업, 국내여행업", "개편 전 구분(일반·국외·국내여행업)과 헷갈리지 않기"] },
    { h: "관광숙박업", p: ["호텔업, 휴양 콘도미니엄업"] },
    { h: "등록·허가", p: ["카지노업: 문화체육관광부장관의 허가", "여행업 등: 특별자치시장·특별자치도지사·시장·군수·구청장(자치구)에게 등록"] }
  ]},
  { id: "l3", subject: "law", title: "관광종사원", notes: [
    { h: "관광통역안내사", p: ["자격은 문화체육관광부장관이 부여 (시험 시행은 한국산업인력공단 위탁)", "외국인 관광객 대상 여행업자는 관광통역안내 자격자를 관광안내에 종사하게 해야 함", "자격증을 다른 사람에게 빌려주거나 빌리는 행위 금지"] }
  ]},
  { id: "i1", subject: "intro", title: "관광의 개념과 구성요소", notes: [
    { h: "관광의 3요소", p: ["관광주체: 관광객", "관광객체: 관광자원·관광대상", "관광매체: 관광사업(여행업·숙박업·교통 등)"] },
    { h: "관광의 형태", p: ["인바운드: 외국인의 국내 관광", "아웃바운드: 내국인의 해외 관광", "인트라바운드(국내 관광): 내국인의 국내 관광"] }
  ]},
  { id: "i2", subject: "intro", title: "관광의 역사", notes: [
    { h: "서양 관광사", p: ["그랜드 투어: 17~18세기 영국 상류층 자제의 유럽 대륙 교육 여행", "토머스 쿡: 1841년 단체 철도 여행을 조직 — 근대적 여행업의 출발점으로 평가"] }
  ]},
  { id: "i3", subject: "intro", title: "관광 이론", notes: [
    { h: "플로그(Plog)의 관광객 유형", p: ["사이코센트릭: 익숙하고 안전한 목적지 선호", "알로센트릭: 새롭고 모험적인 목적지 선호", "미드센트릭: 중간형(다수)"] },
    { h: "버틀러(Butler)의 관광지 수명주기", p: ["탐색 → 참여 → 개발 → 강화 → 정체 → 쇠퇴 또는 회생"] },
    { h: "독시(Doxey)의 짜증지수(Irridex)", p: ["주민 태도 변화: 행복감 → 무관심 → 짜증 → 적대감"] }
  ]},
  { id: "i4", subject: "intro", title: "관광산업과 MICE", notes: [
    { h: "MICE", p: ["Meeting(회의), Incentive travel(포상 관광), Convention(컨벤션), Exhibition(전시)"] }
  ]}
],
questions: [
  { id: "ai-h-001", subject: "history", unit: "h1", source: "ai", q: "신석기 시대의 생활 모습으로 옳은 것은?", c: ["비파형 동검을 사용하였다", "빗살무늬 토기를 만들었다", "고인돌을 축조하였다", "철제 농기구를 널리 사용하였다"], answer: 2, exp: "빗살무늬 토기는 신석기 시대의 대표 토기입니다. 비파형 동검과 고인돌은 청동기 시대, 철제 농기구 보급은 철기 시대의 특징입니다." },
  { id: "ai-h-002", subject: "history", unit: "h1", source: "ai", q: "고조선에 대한 설명으로 옳지 않은 것은?", c: ["8조법 중 일부 조항이 전해진다", "위만 집권 이후 철기 문화가 본격적으로 발전하였다", "기원전 108년 한의 침략으로 멸망하였다", "22담로에 왕족을 파견하였다"], answer: 4, exp: "22담로에 왕족을 파견한 것은 백제 무령왕의 정책입니다." },
  { id: "ai-h-003", subject: "history", unit: "h2", source: "ai", q: "고구려 장수왕의 업적으로 옳은 것은?", c: ["태학을 설립하였다", "평양으로 도읍을 옮겼다", "율령을 반포하였다", "낙랑군을 몰아냈다"], answer: 2, exp: "장수왕은 427년 평양으로 천도하고 남진 정책을 펼쳤습니다. 태학 설립과 율령 반포는 소수림왕, 낙랑군 축출은 미천왕의 업적입니다." },
  { id: "ai-h-004", subject: "history", unit: "h2", source: "ai", q: "신라 진흥왕의 업적으로 옳은 것은?", c: ["한강 유역을 차지하고 순수비를 세웠다", "불교를 처음 공인하였다", "국학을 설립하였다", "독서삼품과를 실시하였다"], answer: 1, exp: "진흥왕은 한강 유역을 확보하고 순수비를 세웠습니다. 불교 공인은 법흥왕, 국학 설립은 신문왕, 독서삼품과는 원성왕입니다." },
  { id: "ai-h-005", subject: "history", unit: "h2", source: "ai", q: "발해에 대한 설명으로 옳은 것은?", c: ["대조영이 건국하였다", "9주 5소경의 지방 제도를 두었다", "골품제로 신분을 구분하였다", "22담로를 설치하였다"], answer: 1, exp: "발해는 698년 대조영이 세웠고, 전성기에 '해동성국'으로 불렸습니다. 9주 5소경과 골품제는 신라, 22담로는 백제입니다." },
  { id: "ai-h-006", subject: "history", unit: "h3", source: "ai", q: "고려 광종이 실시한 정책으로 옳은 것은?", c: ["노비안검법을 실시하였다", "최승로의 시무 28조를 받아들였다", "훈요 10조를 남겼다", "쌍성총관부를 되찾았다"], answer: 1, exp: "광종은 노비안검법과 과거제를 실시해 왕권을 강화했습니다. 시무 28조는 성종, 훈요 10조는 태조, 쌍성총관부 수복은 공민왕입니다." },
  { id: "ai-h-007", subject: "history", unit: "h3", source: "ai", q: "현존하는 세계에서 가장 오래된 금속활자본은?", c: ["무구정광대다라니경", "직지심체요절", "팔만대장경", "삼국사기"], answer: 2, exp: "직지심체요절은 1377년 청주 흥덕사에서 금속활자로 인쇄되었습니다. 무구정광대다라니경과 팔만대장경은 목판 인쇄물입니다." },
  { id: "ai-h-008", subject: "history", unit: "h4", source: "ai", q: "세종 대에 훈민정음이 백성에게 반포된 해는?", c: ["1392년", "1443년", "1446년", "1592년"], answer: 3, exp: "훈민정음은 1443년에 창제되어 1446년에 반포되었습니다. 1392년은 조선 건국, 1592년은 임진왜란입니다." },
  { id: "ai-h-009", subject: "history", unit: "h4", source: "ai", q: "대동법을 처음 실시한 국왕은?", c: ["선조", "광해군", "영조", "정조"], answer: 2, exp: "대동법은 광해군 때인 1608년 경기도에서 처음 실시되었습니다." },
  { id: "ai-h-010", subject: "history", unit: "h4", source: "ai", q: "조선 정조의 업적으로 옳은 것은?", c: ["균역법을 실시하였다", "규장각을 설치하였다", "경국대전을 완성하였다", "훈민정음을 창제하였다"], answer: 2, exp: "정조는 규장각을 설치하고 수원 화성을 축조했습니다. 균역법은 영조, 경국대전 완성은 성종, 훈민정음은 세종입니다." },
  { id: "ai-h-011", subject: "history", unit: "h5", source: "ai", q: "1919년에 있었던 사실로 옳은 것은?", c: ["대한민국 임시정부 수립", "강화도 조약 체결", "대한제국 선포", "갑오개혁 실시"], answer: 1, exp: "1919년 3·1 운동 이후 상하이에서 대한민국 임시정부가 수립되었습니다. 강화도 조약은 1876년, 갑오개혁은 1894년, 대한제국 선포는 1897년입니다." },
  { id: "ai-h-012", subject: "history", unit: "h5", source: "ai", q: "강화도 조약(조일수호조규)에 대한 설명으로 옳은 것은?", c: ["1876년에 체결된 우리나라 최초의 근대적 조약이다", "러시아와 체결한 조약이다", "대한제국 선포 이후 체결되었다", "대등한 관계에서 맺은 평등 조약이다"], answer: 1, exp: "강화도 조약은 1876년 일본과 맺은 최초의 근대적 조약이며, 불평등 조약입니다." },
  { id: "ai-r-001", subject: "resource", unit: "r1", source: "ai", q: "경복궁의 정전(正殿)은?", c: ["인정전", "근정전", "명정전", "중화전"], answer: 2, exp: "경복궁 근정전, 창덕궁 인정전, 창경궁 명정전, 덕수궁 중화전입니다." },
  { id: "ai-r-002", subject: "resource", unit: "r1", source: "ai", q: "후원이 있으며 1997년 유네스코 세계유산에 등재된 궁궐은?", c: ["경복궁", "창덕궁", "덕수궁", "경희궁"], answer: 2, exp: "창덕궁은 1997년 세계유산에 등재되었고, 정전은 인정전입니다." },
  { id: "ai-r-003", subject: "resource", unit: "r2", source: "ai", q: "1995년 우리나라에서 처음 세계유산으로 등재된 유산이 아닌 것은?", c: ["석굴암·불국사", "해인사 장경판전", "종묘", "수원 화성"], answer: 4, exp: "1995년에는 석굴암·불국사, 해인사 장경판전, 종묘가 등재되었습니다. 수원 화성은 1997년입니다." },
  { id: "ai-r-004", subject: "resource", unit: "r2", source: "ai", q: "다음 중 세계자연유산은?", c: ["남한산성", "제주 화산섬과 용암동굴", "조선왕릉", "한국의 역사마을 하회와 양동"], answer: 2, exp: "제주 화산섬과 용암동굴은 2007년 등재된 우리나라 첫 세계자연유산입니다. 나머지는 세계문화유산입니다." },
  { id: "ai-r-005", subject: "resource", unit: "r2", source: "ai", q: "수원 화성을 축조한 국왕은?", c: ["세종", "영조", "정조", "고종"], answer: 3, exp: "수원 화성은 정조 때 축조되었으며, 정약용이 설계에 참여하고 거중기를 활용했습니다." },
  { id: "ai-r-006", subject: "resource", unit: "r3", source: "ai", q: "유네스코 인류무형문화유산이 아닌 것은?", c: ["종묘제례 및 종묘제례악", "판소리", "강릉단오제", "직지심체요절"], answer: 4, exp: "직지심체요절은 세계기록유산입니다." },
  { id: "ai-r-007", subject: "resource", unit: "r2", source: "ai", q: "해인사 장경판전에 보관된 것은?", c: ["직지심체요절", "고려대장경판(팔만대장경)", "조선왕조실록", "훈민정음 해례본"], answer: 2, exp: "해인사 장경판전은 고려대장경판을 보관하기 위한 건물로, 1995년 세계유산에 등재되었습니다." },
  { id: "ai-r-008", subject: "resource", unit: "r3", source: "ai", q: "2024년 시행된 국가유산 체계에서 국가유산의 구분으로 옳은 것은?", c: ["유형문화재·무형문화재·기념물", "문화유산·자연유산·무형유산", "국보·보물·사적", "세계유산·기록유산·무형유산"], answer: 2, exp: "국가유산기본법 시행으로 국가유산은 문화유산·자연유산·무형유산으로 구분합니다. 세부 내용은 국가유산청 자료로 확인하세요." },
  { id: "ai-l-001", subject: "law", unit: "l1", source: "ai", q: "관광기본법의 목적으로 규정된 내용이 아닌 것은?", c: ["국제친선 증진", "국민경제와 국민복지 향상", "건전한 국민관광의 발전 도모", "관광사업자의 독점적 이익 보장"], answer: 4, exp: "관광기본법 제1조는 국제친선 증진, 국민경제와 국민복지 향상, 건전한 국민관광 발전 도모를 목적으로 규정합니다. (현행 법령 확인 권장)" },
  { id: "ai-l-002", subject: "law", unit: "l2", source: "ai", q: "현행 관광진흥법상 여행업의 종류가 아닌 것은?", c: ["종합여행업", "국내외여행업", "국내여행업", "일반여행업"], answer: 4, exp: "2021년 개편으로 여행업은 종합여행업·국내외여행업·국내여행업으로 구분됩니다. 일반여행업은 개편 전 구분입니다. (현행 법령 확인 권장)" },
  { id: "ai-l-003", subject: "law", unit: "l2", source: "ai", q: "관광진흥법상 관광숙박업의 종류로 옳은 것은?", c: ["호텔업, 휴양 콘도미니엄업", "호텔업, 야영장업", "민박업, 호텔업", "휴양 콘도미니엄업, 관광 펜션업"], answer: 1, exp: "관광숙박업은 호텔업과 휴양 콘도미니엄업으로 구분합니다. 야영장업과 관광 펜션업은 관광객 이용시설업에 속합니다. (현행 법령 확인 권장)" },
  { id: "ai-l-004", subject: "law", unit: "l2", source: "ai", q: "카지노업을 경영하려는 자가 받아야 하는 것은?", c: ["시·도지사의 등록", "문화체육관광부장관의 허가", "시장·군수·구청장의 신고", "한국관광공사의 승인"], answer: 2, exp: "카지노업은 문화체육관광부장관의 허가를 받아야 합니다. (현행 법령 확인 권장)" },
  { id: "ai-l-005", subject: "law", unit: "l2", source: "ai", q: "여행업을 경영하려는 자가 등록해야 하는 기관은?", c: ["문화체육관광부장관", "특별자치시장·특별자치도지사·시장·군수·구청장", "한국관광협회중앙회장", "관할 경찰서장"], answer: 2, exp: "여행업 등은 특별자치시장·특별자치도지사·시장·군수·구청장(자치구의 구청장)에게 등록합니다. (현행 법령 확인 권장)" },
  { id: "ai-l-006", subject: "law", unit: "l3", source: "ai", q: "관광통역안내사 자격을 부여하는 자는?", c: ["문화체육관광부장관", "한국관광공사 사장", "시·도지사", "한국산업인력공단 이사장"], answer: 1, exp: "관광종사원 자격은 문화체육관광부장관이 부여하며, 시험 시행은 한국산업인력공단에 위탁되어 있습니다. (현행 법령 확인 권장)" },
  { id: "ai-i-001", subject: "intro", unit: "i1", source: "ai", q: "관광의 구성요소 중 관광매체에 해당하는 것은?", c: ["관광객", "관광자원", "관광사업", "관광욕구"], answer: 3, exp: "관광주체는 관광객, 관광객체는 관광자원, 관광매체는 여행업·숙박업·교통 등 관광사업입니다." },
  { id: "ai-i-002", subject: "intro", unit: "i1", source: "ai", q: "인바운드(Inbound) 관광의 의미로 옳은 것은?", c: ["내국인의 해외 관광", "외국인의 국내 관광", "내국인의 국내 관광", "외국인의 제3국 관광"], answer: 2, exp: "인바운드는 외국인이 우리나라를 방문하는 관광, 아웃바운드는 내국인의 해외 관광입니다." },
  { id: "ai-i-003", subject: "intro", unit: "i2", source: "ai", q: "1841년 단체 철도 여행을 조직하여 근대적 여행업의 출발점으로 평가받는 인물은?", c: ["토머스 쿡", "마르코 폴로", "세자르 리츠", "존 로크"], answer: 1, exp: "토머스 쿡은 1841년 단체 철도 여행을 조직했습니다. 세자르 리츠는 호텔 경영으로 유명합니다." },
  { id: "ai-i-004", subject: "intro", unit: "i2", source: "ai", q: "17~18세기 영국 상류층 자제들이 교육을 목적으로 유럽 대륙을 여행한 것은?", c: ["그랜드 투어", "크루즈 투어", "인센티브 투어", "에코 투어"], answer: 1, exp: "그랜드 투어(Grand Tour)는 교양과 견문을 넓히기 위한 장기 교육 여행이었습니다." },
  { id: "ai-i-005", subject: "intro", unit: "i3", source: "ai", q: "플로그(Plog)의 유형 중 새롭고 모험적인 목적지를 선호하는 관광객은?", c: ["사이코센트릭", "미드센트릭", "알로센트릭", "에고센트릭"], answer: 3, exp: "알로센트릭은 새롭고 이국적인 곳을, 사이코센트릭은 익숙하고 안전한 곳을 선호합니다." },
  { id: "ai-i-006", subject: "intro", unit: "i3", source: "ai", q: "버틀러(Butler)의 관광지 수명주기 모형에서 첫 번째 단계는?", c: ["개발", "탐색", "강화", "정체"], answer: 2, exp: "탐색 → 참여 → 개발 → 강화 → 정체 → 쇠퇴 또는 회생 순서입니다." },
  { id: "ai-i-007", subject: "intro", unit: "i3", source: "ai", q: "독시(Doxey)의 짜증지수(Irridex)에서 주민 태도의 변화 순서로 옳은 것은?", c: ["무관심 → 행복감 → 짜증 → 적대감", "행복감 → 무관심 → 짜증 → 적대감", "행복감 → 짜증 → 무관심 → 적대감", "적대감 → 짜증 → 무관심 → 행복감"], answer: 2, exp: "관광 개발 초기의 행복감(Euphoria)에서 무관심(Apathy), 짜증(Annoyance), 적대감(Antagonism)으로 변합니다." },
  { id: "ai-i-008", subject: "intro", unit: "i4", source: "ai", q: "MICE 산업에서 'I'가 뜻하는 것은?", c: ["Information", "Incentive travel", "Investment", "Infrastructure"], answer: 2, exp: "MICE는 Meeting, Incentive travel, Convention, Exhibition입니다." }
],
cards: [
  { id: "c-h-1", subject: "history", unit: "h1", front: "빗살무늬 토기·간석기·움집", back: "신석기 시대" },
  { id: "c-h-2", subject: "history", unit: "h1", front: "비파형 동검·고인돌·민무늬 토기", back: "청동기 시대" },
  { id: "c-h-3", subject: "history", unit: "h2", front: "427년 평양 천도", back: "고구려 장수왕" },
  { id: "c-h-4", subject: "history", unit: "h2", front: "22담로에 왕족 파견", back: "백제 무령왕" },
  { id: "c-h-5", subject: "history", unit: "h2", front: "독서삼품과", back: "통일신라 원성왕" },
  { id: "c-h-6", subject: "history", unit: "h3", front: "노비안검법·과거제", back: "고려 광종" },
  { id: "c-h-7", subject: "history", unit: "h3", front: "직지심체요절 (1377, 청주 흥덕사)", back: "현존 최고(最古) 금속활자본" },
  { id: "c-h-8", subject: "history", unit: "h4", front: "훈민정음 창제 / 반포", back: "1443년 창제 / 1446년 반포 (세종)" },
  { id: "c-h-9", subject: "history", unit: "h4", front: "대동법 첫 시행", back: "광해군, 1608년 경기도" },
  { id: "c-h-10", subject: "history", unit: "h5", front: "강화도 조약", back: "1876년, 최초의 근대적 조약 (불평등 조약)" },
  { id: "c-r-1", subject: "resource", unit: "r1", front: "경복궁 / 창덕궁의 정전", back: "근정전 / 인정전" },
  { id: "c-r-2", subject: "resource", unit: "r1", front: "창경궁 / 덕수궁 / 경희궁의 정전", back: "명정전 / 중화전 / 숭정전" },
  { id: "c-r-3", subject: "resource", unit: "r2", front: "1995년 등재 세계유산 3건", back: "석굴암·불국사, 해인사 장경판전, 종묘" },
  { id: "c-r-4", subject: "resource", unit: "r2", front: "우리나라 세계자연유산", back: "제주 화산섬과 용암동굴(2007), 한국의 갯벌(2021)" },
  { id: "c-r-5", subject: "resource", unit: "r3", front: "김장 문화 인류무형문화유산 등재", back: "2013년" },
  { id: "c-r-6", subject: "resource", unit: "r3", front: "국가유산의 3구분", back: "문화유산 · 자연유산 · 무형유산" },
  { id: "c-l-1", subject: "law", unit: "l1", front: "관광기본법의 목적 3가지", back: "국제친선 증진 / 국민경제·국민복지 향상 / 건전한 국민관광 발전" },
  { id: "c-l-2", subject: "law", unit: "l2", front: "현행 여행업 3종류", back: "종합여행업 · 국내외여행업 · 국내여행업" },
  { id: "c-l-3", subject: "law", unit: "l2", front: "관광숙박업 2종류", back: "호텔업 · 휴양 콘도미니엄업" },
  { id: "c-l-4", subject: "law", unit: "l2", front: "카지노업", back: "문화체육관광부장관의 허가" },
  { id: "c-l-5", subject: "law", unit: "l3", front: "관광통역안내사 자격 부여", back: "문화체육관광부장관 (시험 시행: 한국산업인력공단 위탁)" },
  { id: "c-i-1", subject: "intro", unit: "i1", front: "관광주체 / 관광객체 / 관광매체", back: "관광객 / 관광자원 / 관광사업" },
  { id: "c-i-2", subject: "intro", unit: "i2", front: "토머스 쿡", back: "1841년 단체 철도 여행 — 근대 여행업의 출발" },
  { id: "c-i-3", subject: "intro", unit: "i3", front: "알로센트릭 vs 사이코센트릭", back: "새롭고 모험적 vs 익숙하고 안전한 목적지 선호" },
  { id: "c-i-4", subject: "intro", unit: "i3", front: "버틀러 수명주기 6단계", back: "탐색→참여→개발→강화→정체→쇠퇴/회생" },
  { id: "c-i-5", subject: "intro", unit: "i3", front: "독시 짜증지수 4단계", back: "행복감→무관심→짜증→적대감" },
  { id: "c-i-6", subject: "intro", unit: "i4", front: "MICE", back: "Meeting · Incentive travel · Convention · Exhibition" }
],
interview: {
  topics: [
    { id: "history",    ko: "한국 역사와 문화",      en: "Korean history & culture" },
    { id: "attraction", ko: "주요 관광지 소개",      en: "Major attractions" },
    { id: "food",       ko: "전통음식과 명절",        en: "Food & holidays" },
    { id: "unesco",     ko: "유네스코 세계유산",      en: "UNESCO World Heritage" },
    { id: "service",    ko: "외국인 관광객 응대",      en: "Serving tourists" },
    { id: "trouble",    ko: "불만·돌발상황 대응",      en: "Complaints & emergencies" },
    { id: "ethics",     ko: "역할과 직업윤리",        en: "Role & ethics" }
  ],
  questions: [
    { id: "iv-hist-1", topic: "history",
      q: "Can you explain Hangeul and why Koreans are proud of it?",
      qko: "한글에 대해 설명하고, 한국인이 한글을 자랑스러워하는 이유를 말해 주세요.",
      levels: {
        basic: { en: "Hangeul is the Korean alphabet. King Sejong created it in 1443. It is easy to learn because it is very scientific. Koreans are very proud of it.",
                 ko: "한글은 한국의 문자입니다. 세종대왕이 1443년에 만들었습니다. 매우 과학적이어서 배우기 쉽습니다. 한국인들은 한글을 매우 자랑스러워합니다." },
        inter: { en: "Hangeul is the Korean writing system. It was created by King Sejong the Great in 1443 and announced to the people in 1446. Before Hangeul, Koreans used Chinese characters, which were very hard for ordinary people to learn. King Sejong wanted everyone to read and write easily. Today we celebrate Hangeul Day every year on October 9th.",
                 ko: "한글은 한국의 문자 체계입니다. 1443년 세종대왕이 만들었고 1446년 백성에게 반포했습니다. 한글 이전에는 한자를 썼는데, 일반 백성이 배우기에는 매우 어려웠습니다. 세종대왕은 모든 사람이 쉽게 읽고 쓰기를 바랐습니다. 오늘날 우리는 매년 10월 9일을 한글날로 기념합니다." },
        adv:   { en: "Hangeul is one of the few writing systems in the world whose creator and purpose are clearly known. King Sejong created it in 1443 and proclaimed it in 1446 so that common people, not just the elite, could express themselves in writing. What makes it special is its scientific design. The basic consonants imitate the shape of the speech organs, and the vowels are based on three symbols for heaven, earth, and humans. The book that explains these principles, the Hunminjeongeum Haerye, is listed in UNESCO's Memory of the World Register. So for Koreans, Hangeul is not just an alphabet. It is a symbol of a king's respect for his people.",
                 ko: "한글은 만든 사람과 목적이 분명히 알려진, 세계에서 몇 안 되는 문자입니다. 세종대왕은 소수의 지배층뿐 아니라 일반 백성도 글로 뜻을 표현할 수 있도록 1443년에 한글을 창제하고 1446년에 반포했습니다. 한글이 특별한 이유는 과학적인 설계에 있습니다. 기본 자음은 발음 기관의 모양을 본떴고, 모음은 하늘·땅·사람을 뜻하는 세 기호를 바탕으로 합니다. 이 원리를 설명한 책인 훈민정음 해례본은 유네스코 세계기록유산에 등재되어 있습니다. 그래서 한국인에게 한글은 단순한 문자가 아니라 백성을 아낀 왕의 마음을 상징합니다." }
      },
      vocab: [["writing system","문자 체계"],["proclaim","반포하다, 선포하다"],["common people","일반 백성"],["imitate","본뜨다, 모방하다"],["speech organs","발음 기관"],["Memory of the World Register","세계기록유산 목록"]],
      follow: ["How many letters does modern Hangeul have?", "Can you show me how to write my name in Hangeul?", "What else is King Sejong famous for?"] },
    { id: "iv-attr-1", topic: "attraction",
      q: "If a tourist has only one day in Seoul, what course would you recommend?",
      qko: "관광객이 서울에서 하루만 머문다면 어떤 코스를 추천하겠습니까?",
      levels: {
        basic: { en: "I would start at Gyeongbokgung Palace in the morning. Then we can walk to Bukchon Hanok Village. In the afternoon, we can visit Insadong for traditional crafts and tea. In the evening, I recommend N Seoul Tower for the night view.",
                 ko: "아침에는 경복궁에서 시작하겠습니다. 그다음 북촌 한옥마을까지 걸어갈 수 있습니다. 오후에는 인사동에서 전통 공예품과 차를 즐길 수 있습니다. 저녁에는 야경을 보러 N서울타워에 가는 것을 추천합니다." },
        inter: { en: "I'd recommend a course that shows both old and new Seoul. In the morning, we visit Gyeongbokgung Palace, the main royal palace of the Joseon Dynasty, and watch the royal guard changing ceremony. If you wear hanbok, admission to the palace is free. Next, we walk to Bukchon Hanok Village, where people still live in traditional houses. After lunch in Insadong, we go to Myeongdong for shopping and street food. We finish the day at N Seoul Tower with a beautiful night view.",
                 ko: "옛 서울과 새로운 서울을 모두 보여 주는 코스를 추천합니다. 아침에는 조선의 법궁인 경복궁을 방문해 수문장 교대식을 봅니다. 한복을 입으면 궁궐 입장이 무료입니다. 다음으로 지금도 사람들이 전통 가옥에 살고 있는 북촌 한옥마을로 걸어갑니다. 인사동에서 점심을 먹은 뒤 명동에서 쇼핑과 길거리 음식을 즐깁니다. 마지막으로 N서울타워에서 아름다운 야경을 보며 하루를 마무리합니다." },
        adv:   { en: "It depends on the guest's interests, but for a first-time visitor I'd design a 'past meets present' course. We begin at Gyeongbokgung, built in 1395 as the main palace of the Joseon Dynasty, with Bugaksan Mountain standing behind it. Then we stroll through Bukchon, a living residential area, so I'd remind guests to keep their voices down out of respect for the residents. In the afternoon, we contrast that with modern Seoul: Cheonggyecheon Stream, which was once covered by an elevated highway and restored in 2005, and the busy streets of Myeongdong. Finally, N Seoul Tower on Namsan gives a panoramic view of how the city has grown around its old walls.",
                 ko: "손님의 관심사에 따라 다르지만, 처음 오신 분께는 '과거와 현재의 만남' 코스를 짜겠습니다. 1395년 조선의 법궁으로 지어졌고 뒤로 북악산이 자리한 경복궁에서 시작합니다. 이어서 실제 주민이 사는 북촌을 천천히 걷는데, 주민을 배려해 목소리를 낮추도록 안내하겠습니다. 오후에는 고가도로에 덮여 있다가 2005년에 복원된 청계천과 활기찬 명동 거리로 현대 서울을 대비해 보여 드립니다. 마지막으로 남산의 N서울타워에서 옛 성곽을 중심으로 도시가 어떻게 성장했는지 한눈에 보여 드립니다." }
      },
      vocab: [["main palace","법궁(정궁)"],["royal guard changing ceremony","수문장 교대식"],["residential area","주거 지역"],["stroll","거닐다, 산책하다"],["panoramic view","전경, 파노라마 경치"],["first-time visitor","첫 방문객"]],
      follow: ["What if it rains that day?", "Which course would you recommend for a family with small children?", "How would you get around the city, by subway or by bus?"] },
    { id: "iv-food-1", topic: "food",
      q: "Can you explain Chuseok to foreign visitors?",
      qko: "외국인 방문객에게 추석을 설명해 주세요.",
      levels: {
        basic: { en: "Chuseok is a big Korean holiday, like Thanksgiving. It is on August 15th of the lunar calendar. Families get together and eat songpyeon, a rice cake. They also visit their ancestors' graves.",
                 ko: "추석은 추수감사절과 비슷한 한국의 큰 명절입니다. 음력 8월 15일입니다. 가족이 모여 떡의 한 종류인 송편을 먹습니다. 조상의 묘도 찾아갑니다." },
        inter: { en: "Chuseok is one of the biggest traditional holidays in Korea, and it's often called Korean Thanksgiving. It falls on the 15th day of the eighth lunar month, when the full moon is bright. Many people travel to their hometowns to see their families. They hold a memorial service for their ancestors called charye and visit family graves, which is called seongmyo. The most famous Chuseok food is songpyeon, a half-moon-shaped rice cake filled with sesame, beans, or chestnuts.",
                 ko: "추석은 한국에서 가장 큰 전통 명절 중 하나로, 흔히 한국의 추수감사절이라고 불립니다. 보름달이 밝게 뜨는 음력 8월 15일입니다. 많은 사람이 가족을 만나러 고향으로 갑니다. 조상께 차례라는 제사를 지내고, 성묘라고 부르는 가족 묘소 방문을 합니다. 가장 유명한 추석 음식은 깨·콩·밤 등을 넣어 반달 모양으로 빚은 떡인 송편입니다." },
        adv:   { en: "Chuseok, also called Hangawi, is a harvest festival held on the 15th day of the eighth lunar month. It's a time to give thanks to our ancestors for the year's harvest. Families set up charye, a ritual table with newly harvested rice and fruit, and before the holiday many people tidy up their ancestors' graves, a custom called beolcho. Families also make songpyeon together, and there's an old saying that whoever makes pretty songpyeon will have a pretty daughter. These days, traditions are changing. Some families simplify the ritual or even travel abroad, but the core values remain the same: gratitude and family togetherness. For tourists, it's a good chance to enjoy folk games at palaces and museums, but they should expect heavy traffic and some closed shops.",
                 ko: "한가위라고도 부르는 추석은 음력 8월 15일에 지내는 수확 축제입니다. 한 해의 수확을 조상께 감사드리는 때입니다. 가족들은 햅쌀과 과일로 차례상을 차리고, 명절 전에는 많은 사람이 벌초라고 하는 조상 묘 정리를 합니다. 가족이 함께 송편을 빚기도 하는데, 송편을 예쁘게 빚으면 예쁜 딸을 낳는다는 옛말이 있습니다. 요즘은 전통이 바뀌고 있어 차례를 간소화하거나 해외여행을 가는 가족도 있지만, 감사와 가족의 화합이라는 핵심 가치는 그대로입니다. 관광객에게는 궁궐과 박물관에서 민속놀이를 즐길 좋은 기회지만, 교통 체증과 일부 상점의 휴무는 예상해야 합니다." }
      },
      vocab: [["harvest festival","수확 축제"],["lunar calendar","음력"],["ancestral rite / memorial service","제사, 차례"],["give thanks to","~에게 감사드리다"],["family togetherness","가족의 화합"],["heavy traffic","교통 체증"]],
      follow: ["What is the difference between Chuseok and Seollal?", "Can tourists join any Chuseok activities?", "What do Koreans usually give as Chuseok gifts?"] },
    { id: "iv-food-2", topic: "food",
      q: "What is kimchi, and why is it important to Koreans?",
      qko: "김치는 무엇이며, 한국인에게 왜 중요한가요?",
      levels: {
        basic: { en: "Kimchi is a traditional Korean side dish. It is made of fermented vegetables like napa cabbage and radish. It is spicy and healthy. Koreans eat kimchi with almost every meal.",
                 ko: "김치는 한국의 전통 반찬입니다. 배추나 무 같은 채소를 발효시켜 만듭니다. 맵고 건강에 좋습니다. 한국인은 거의 매 끼니 김치를 먹습니다." },
        inter: { en: "Kimchi is fermented vegetables, usually napa cabbage or radish, seasoned with red pepper powder, garlic, ginger, and salted seafood. Because it's fermented, it's rich in probiotics, which are good for digestion. In late autumn, families and neighbors get together to make a large amount of kimchi for the winter. This tradition is called kimjang, and it was added to UNESCO's list of Intangible Cultural Heritage in 2013.",
                 ko: "김치는 주로 배추나 무를 고춧가루, 마늘, 생강, 젓갈로 양념해 발효시킨 음식입니다. 발효 음식이라 소화에 좋은 유산균이 풍부합니다. 늦가을이면 가족과 이웃이 모여 겨울 동안 먹을 김치를 많이 담급니다. 이 전통을 김장이라고 하며, 2013년 유네스코 인류무형문화유산에 등재되었습니다." },
        adv:   { en: "Kimchi is much more than a spicy side dish. It reflects how Koreans have lived with their climate. Long, cold winters made it hard to get fresh vegetables, so people developed fermentation to preserve them. There are many kinds of kimchi depending on the region and the season. For example, baek-kimchi, or white kimchi, isn't spicy at all, so it's a good start for visitors who can't handle spicy food. The communal custom of kimjang, making kimchi together in early winter, was inscribed on UNESCO's Representative List of the Intangible Cultural Heritage of Humanity in 2013, because it strengthens the bonds within families and communities.",
                 ko: "김치는 단순히 매운 반찬이 아닙니다. 한국인이 기후에 적응하며 살아온 방식을 보여 줍니다. 길고 추운 겨울에는 신선한 채소를 구하기 어려웠기 때문에 채소를 보존하는 발효 기술이 발달했습니다. 지역과 계절에 따라 김치 종류도 다양합니다. 예를 들어 백김치는 전혀 맵지 않아서 매운 음식을 못 드시는 분께 좋은 시작입니다. 초겨울에 함께 김치를 담그는 공동체 풍습인 김장은 가족과 공동체의 유대를 강화한다는 점을 인정받아 2013년 유네스코 인류무형문화유산 대표목록에 등재되었습니다." }
      },
      vocab: [["fermented","발효된"],["side dish","반찬"],["preserve","보존하다"],["communal","공동의, 공동체의"],["inscribe","(목록에) 등재하다"],["strengthen bonds","유대를 강화하다"]],
      follow: ["Is all kimchi spicy?", "How long can kimchi be kept?", "Which Korean dish would you recommend to someone who has never tried Korean food?"] },
    { id: "iv-unesco-1", topic: "unesco",
      q: "Please introduce one of Korea's UNESCO World Heritage Sites.",
      qko: "한국의 유네스코 세계유산 한 곳을 소개해 주세요.",
      levels: {
        basic: { en: "I'd like to introduce Bulguksa Temple and Seokguram Grotto in Gyeongju. They were built in the Silla period more than 1,200 years ago. They became UNESCO World Heritage Sites in 1995. Seokguram has a beautiful stone Buddha statue.",
                 ko: "경주의 불국사와 석굴암을 소개하겠습니다. 1,200여 년 전 신라 시대에 지어졌습니다. 1995년 유네스코 세계유산이 되었습니다. 석굴암에는 아름다운 석조 불상이 있습니다." },
        inter: { en: "Bulguksa Temple and Seokguram Grotto are in Gyeongju, the old capital of the Silla Kingdom. They were built in the 8th century and were listed as UNESCO World Heritage Sites in 1995. Bulguksa is famous for its stone stairways and two stone pagodas, Dabotap and Seokgatap. Seokguram is a man-made cave temple with a large Buddha statue inside. Together, they show the high level of Silla's architecture and art.",
                 ko: "불국사와 석굴암은 신라의 옛 수도 경주에 있습니다. 8세기에 지어졌고 1995년 유네스코 세계유산에 등재되었습니다. 불국사는 돌계단과 다보탑·석가탑 두 석탑으로 유명합니다. 석굴암은 안에 큰 불상이 있는 인공 석굴 사원입니다. 두 유산은 신라 건축과 예술의 높은 수준을 보여 줍니다." },
        adv:   { en: "Bulguksa Temple and Seokguram Grotto, inscribed together in 1995, are masterpieces of 8th-century Unified Silla Buddhist art. Construction is said to have begun in 751 under Kim Dae-seong. Bulguksa was designed to represent an ideal Buddhist world on earth; its name means 'Temple of the Buddha Land.' Its two pagodas show contrasting styles: Seokgatap is simple and elegant, while Dabotap is complex and decorative. Seokguram is an artificial grotto built with granite, and it houses a seated Buddha facing east toward the sea. When I guide there, I ask visitors to notice the calm expression of the Buddha, because many people find it unforgettable.",
                 ko: "1995년 함께 등재된 불국사와 석굴암은 8세기 통일신라 불교 예술의 걸작입니다. 751년 김대성이 짓기 시작했다고 전해집니다. 불국사는 지상에 구현한 이상적인 불교 세계를 표현하며, 이름도 '부처님 나라의 절'이라는 뜻입니다. 두 탑은 대조적인 양식을 보여 주는데, 석가탑은 단순하고 우아하며 다보탑은 복잡하고 화려합니다. 석굴암은 화강암으로 쌓은 인공 석굴로, 동쪽 바다를 향해 앉은 불상을 모시고 있습니다. 저는 안내할 때 불상의 평온한 표정을 눈여겨보시라고 말씀드리는데, 많은 분이 잊지 못할 인상을 받기 때문입니다." }
      },
      vocab: [["grotto","석굴"],["pagoda","탑"],["masterpiece","걸작"],["granite","화강암"],["contrasting styles","대조적인 양식"],["seated Buddha","좌불상"]],
      follow: ["Why is it called Bulguksa?", "Are there other World Heritage Sites in Gyeongju?", "What is the difference between a temple and a pagoda?"] },
    { id: "iv-serv-1", topic: "service",
      q: "How would you welcome a tour group arriving at the airport?",
      qko: "공항에 도착한 단체 관광객을 어떻게 맞이하겠습니까?",
      levels: {
        basic: { en: "First, I hold a sign with the group's name. When they arrive, I greet them with a smile and introduce myself. I check that everyone is here and that they have their luggage. Then I guide them to the bus.",
                 ko: "먼저 단체 이름이 적힌 피켓을 듭니다. 도착하면 웃으며 인사하고 제 소개를 합니다. 모두 왔는지, 짐을 다 챙겼는지 확인합니다. 그다음 버스로 안내합니다." },
        inter: { en: "I would arrive at the airport early and check the flight status. I'd hold a sign with the group name at the arrival gate. When the guests come out, I'd greet them warmly, introduce myself, and count the members. On the bus, I'd briefly explain the schedule for the day, the weather, and some useful tips, like how to use a transportation card. I'd also give them my phone number in case of an emergency.",
                 ko: "공항에 일찍 도착해 항공편 상태를 확인하겠습니다. 입국장에서 단체 이름이 적힌 피켓을 들고 있겠습니다. 손님들이 나오면 반갑게 인사하고 제 소개를 한 뒤 인원을 확인하겠습니다. 버스에서는 그날 일정, 날씨, 교통카드 사용법 같은 유용한 정보를 간단히 설명하겠습니다. 비상시를 대비해 제 전화번호도 알려 드리겠습니다." },
        adv:   { en: "A good first impression sets the tone for the whole tour. I'd confirm the arrival time and the bus location in advance, and arrive at least 30 minutes early. After greeting the guests with a sign and a warm welcome, I'd do a headcount and check for any missing luggage before we leave the terminal. On the bus, I'd keep the briefing short, because people are tired after a long flight: today's plan, the hotel check-in time, safety tips, and my contact number. I'd also ask whether anyone has dietary restrictions or health issues, so I can prepare for the rest of the trip. A little humor and a simple Korean word like 'annyeonghaseyo' usually help everyone relax.",
                 ko: "좋은 첫인상이 여행 전체의 분위기를 결정합니다. 도착 시각과 버스 위치를 미리 확인하고 최소 30분 일찍 도착하겠습니다. 피켓을 들고 반갑게 맞이한 뒤, 터미널을 떠나기 전에 인원과 분실 수하물 여부를 확인하겠습니다. 장거리 비행으로 피곤하실 테니 버스 안내는 짧게 하겠습니다. 오늘 일정, 호텔 체크인 시간, 안전 수칙, 제 연락처 정도입니다. 남은 일정을 준비할 수 있도록 식이 제한이나 건강 문제가 있는 분이 계신지도 여쭤보겠습니다. 약간의 유머와 '안녕하세요' 같은 간단한 한국어는 보통 모두의 긴장을 풀어 줍니다." }
      },
      vocab: [["arrival gate","입국장"],["headcount","인원 점검"],["set the tone","분위기를 정하다"],["briefing","간단한 안내"],["dietary restrictions","식이 제한"],["in case of an emergency","비상시에 대비해"]],
      follow: ["What if the flight is delayed for three hours?", "What if a guest's luggage doesn't arrive?", "What information do you put in your welcome speech?"] },
    { id: "iv-trbl-1", topic: "trouble",
      q: "A tourist complains that the food is too spicy. What would you do?",
      qko: "관광객이 음식이 너무 맵다고 불평합니다. 어떻게 하겠습니까?",
      levels: {
        basic: { en: "I would say sorry first. Then I would ask the restaurant for a less spicy dish. I can recommend food like bulgogi. Next time, I will check before ordering.",
                 ko: "먼저 사과하겠습니다. 그다음 식당에 덜 매운 음식을 요청하겠습니다. 불고기 같은 음식을 추천할 수 있습니다. 다음부터는 주문 전에 확인하겠습니다." },
        inter: { en: "First, I'd apologize and listen to how the guest feels. Then I'd talk to the restaurant staff and ask for a mild dish, such as bulgogi, galbitang, or bibimbap without red pepper paste. I'd also bring some water or milk to cool down the spicy taste. For the rest of the tour, I'd check everyone's preferences in advance and tell them which dishes are spicy.",
                 ko: "먼저 사과하고 손님의 이야기를 듣겠습니다. 그다음 식당 직원에게 불고기, 갈비탕, 고추장을 넣지 않은 비빔밥처럼 순한 음식을 요청하겠습니다. 매운맛을 달랠 물이나 우유도 가져다 드리겠습니다. 남은 일정에서는 미리 모두의 선호를 확인하고 어떤 음식이 매운지 알려 드리겠습니다." },
        adv:   { en: "I'd take it seriously, because food is a big part of travel satisfaction. I'd apologize sincerely and offer an immediate alternative, such as bulgogi, japchae, or bibimbap with the red pepper paste on the side. Instead of being defensive, I'd turn it into a learning moment: many Korean dishes can be adjusted, and I'd teach a useful phrase, 'deol maepge haejuseyo,' which means 'please make it less spicy.' Afterwards, I'd note the guest's preference and share it with the restaurants on our itinerary, so the same problem doesn't happen again. Handling a complaint quickly and kindly can actually increase the guest's trust in the guide.",
                 ko: "음식은 여행 만족도에서 큰 부분을 차지하므로 진지하게 대응하겠습니다. 진심으로 사과하고 불고기, 잡채, 고추장을 따로 내는 비빔밥 같은 대안을 바로 제안하겠습니다. 방어적으로 굴기보다 배움의 기회로 바꾸겠습니다. 많은 한국 음식은 맵기를 조절할 수 있다고 알려 드리고, '덜 맵게 해 주세요'라는 유용한 표현도 가르쳐 드리겠습니다. 그 후 손님의 선호를 기록해 일정에 있는 식당들과 공유해 같은 문제가 다시 생기지 않게 하겠습니다. 불만을 빠르고 친절하게 처리하면 오히려 가이드에 대한 신뢰가 커질 수 있습니다." }
      },
      vocab: [["apologize sincerely","진심으로 사과하다"],["mild","순한, 맵지 않은"],["on the side","따로 곁들여"],["defensive","방어적인"],["preference","선호"],["travel satisfaction","여행 만족도"]],
      follow: ["What if the guest refuses to eat anything at the restaurant?", "How do you prepare for guests with food allergies?", "What if the guest asks for a refund?"] },
    { id: "iv-trbl-2", topic: "trouble",
      q: "One of your tourists is missing. What would you do?",
      qko: "관광객 한 명이 사라졌습니다. 어떻게 하겠습니까?",
      levels: {
        basic: { en: "I would stay calm. I would call the tourist's phone. I would ask the other tourists when they last saw the person. If I cannot find the person, I would call the police.",
                 ko: "침착함을 유지하겠습니다. 그 관광객에게 전화하겠습니다. 다른 관광객들에게 마지막으로 언제 봤는지 묻겠습니다. 찾지 못하면 경찰에 신고하겠습니다." },
        inter: { en: "First, I would stay calm and keep the rest of the group together in a safe place. I'd try to call the missing tourist and ask the other members when and where they last saw the person. Then I'd search the nearby area and ask the staff at the site to make an announcement. If we still can't find the person, I'd report it to the police and contact my travel agency. That's why I share my phone number and a meeting point at the start of every tour.",
                 ko: "먼저 침착하게 나머지 일행을 안전한 곳에 모아 두겠습니다. 사라진 관광객에게 전화해 보고, 다른 일행에게 언제 어디서 마지막으로 봤는지 묻겠습니다. 그다음 주변을 찾아보고 관광지 직원에게 안내 방송을 부탁하겠습니다. 그래도 찾지 못하면 경찰에 신고하고 여행사에 연락하겠습니다. 그래서 저는 매 투어 시작 때 제 전화번호와 집결 장소를 알려 드립니다." },
        adv:   { en: "My priority is the safety of both the missing guest and the rest of the group. I'd ask a reliable group member or the driver to stay with the others while I check the last place the guest was seen, and I'd ask the site staff to make an announcement in English. Since prevention is the best solution, I always give guests a card with my number, the hotel address in Korean, and a clear meeting point. If the guest isn't found within a reasonable time, I'd report it to the police by calling 112 and inform my travel agency. Tourists can also call the 1330 Korea Travel Hotline for interpretation help.",
                 ko: "제 최우선 목표는 사라진 손님과 나머지 일행 모두의 안전입니다. 믿을 만한 일행이나 기사님께 다른 분들과 함께 있어 달라고 부탁하고, 저는 손님을 마지막으로 본 장소를 확인하며 관광지 직원에게 영어 안내 방송을 요청하겠습니다. 예방이 최선이므로 저는 항상 제 번호, 한국어로 쓴 호텔 주소, 명확한 집결 장소가 적힌 카드를 드립니다. 적절한 시간 안에 찾지 못하면 112로 경찰에 신고하고 여행사에 알리겠습니다. 관광객은 통역 도움이 필요할 때 1330 관광통역안내전화도 이용할 수 있습니다." }
      },
      vocab: [["stay calm","침착함을 유지하다"],["meeting point","집결 장소"],["make an announcement","안내 방송을 하다"],["report to the police","경찰에 신고하다"],["prevention","예방"],["within a reasonable time","적절한 시간 안에"]],
      follow: ["What would you do if a guest gets sick during the tour?", "How do you keep a large group together in a crowded place?", "What if a guest loses their passport?"] },
    { id: "iv-eth-1", topic: "ethics",
      q: "What do you think is the most important quality of a tour interpreter guide?",
      qko: "관광통역안내사에게 가장 중요한 자질은 무엇이라고 생각합니까?",
      levels: {
        basic: { en: "I think the most important quality is a sense of responsibility. A guide must keep tourists safe. A guide also needs to give correct information. I want to be a guide whom tourists can trust.",
                 ko: "가장 중요한 자질은 책임감이라고 생각합니다. 가이드는 관광객을 안전하게 지켜야 합니다. 또 정확한 정보를 전달해야 합니다. 저는 관광객이 믿을 수 있는 가이드가 되고 싶습니다." },
        inter: { en: "In my opinion, the most important quality is responsibility. A tour guide is responsible for the guests' safety, schedule, and satisfaction. Of course, language skills and knowledge of Korean history are important, but without responsibility and a friendly attitude, tourists can't trust the guide. I believe a guide is a civilian diplomat who shows the real image of Korea.",
                 ko: "제 생각에 가장 중요한 자질은 책임감입니다. 가이드는 손님의 안전, 일정, 만족을 책임집니다. 물론 언어 능력과 한국사 지식도 중요하지만, 책임감과 친절한 태도가 없으면 관광객은 가이드를 신뢰할 수 없습니다. 저는 가이드가 한국의 진짜 모습을 보여 주는 민간 외교관이라고 생각합니다." },
        adv:   { en: "I'd say it's a balance of three things: accurate knowledge, hospitality, and integrity. But if I had to choose one, I'd pick integrity. A guide is often the only Korean a tourist spends a lot of time with, so in a sense, we act as civilian diplomats. If a guide gives wrong information or pushes guests into shopping, it damages not just one tour but Korea's image as a destination. As a working professional, I've learned that trust is built through small, consistent actions: being on time, keeping promises, and admitting when I don't know something and then finding out the answer.",
                 ko: "정확한 지식, 환대, 정직함 세 가지의 균형이라고 말씀드리고 싶습니다. 하지만 하나만 고른다면 정직함입니다. 가이드는 관광객이 가장 오랜 시간을 함께 보내는 유일한 한국인인 경우가 많아서, 어떤 의미에서 민간 외교관 역할을 합니다. 가이드가 잘못된 정보를 주거나 쇼핑을 강요하면 한 번의 투어가 아니라 관광지로서 한국의 이미지가 손상됩니다. 직장 생활을 하며 저는 신뢰가 시간 지키기, 약속 지키기, 모르는 것은 모른다고 인정하고 답을 찾아 알려 드리기 같은 작고 꾸준한 행동으로 쌓인다는 것을 배웠습니다." }
      },
      vocab: [["sense of responsibility","책임감"],["integrity","정직함, 진실성"],["hospitality","환대"],["civilian diplomat","민간 외교관"],["consistent","꾸준한, 일관된"],["admit","인정하다"]],
      follow: ["Why do you want to become a tour interpreter guide?", "How will your current job experience help you as a guide?", "What would you do if you didn't know the answer to a tourist's question?"] },
    { id: "iv-eth-2", topic: "ethics",
      q: "What would you do if a shop offered you a commission for bringing tourists?",
      qko: "상점이 관광객을 데려오면 수수료를 주겠다고 제안하면 어떻게 하겠습니까?",
      levels: {
        basic: { en: "I would not force tourists to go shopping. If a shopping stop is in the schedule, I will explain it honestly. Tourists can choose freely. Their trust is more important than money.",
                 ko: "관광객에게 쇼핑을 강요하지 않겠습니다. 일정에 쇼핑이 있다면 솔직하게 설명하겠습니다. 관광객은 자유롭게 선택할 수 있습니다. 돈보다 그들의 신뢰가 더 중요합니다." },
        inter: { en: "I would never force tourists to buy things. Forced shopping is one of the most common complaints from foreign visitors, and it hurts Korea's image. If a shopping stop is part of the official itinerary, I would tell the guests clearly and let them decide freely. I'd rather recommend places where they can find good quality at a fair price.",
                 ko: "관광객에게 절대 구매를 강요하지 않겠습니다. 강제 쇼핑은 외국인 방문객의 가장 흔한 불만 중 하나이며 한국의 이미지를 해칩니다. 쇼핑이 공식 일정에 포함되어 있다면 손님께 분명히 알리고 자유롭게 결정하게 하겠습니다. 차라리 좋은 품질의 물건을 합리적인 가격에 살 수 있는 곳을 추천하겠습니다." },
        adv:   { en: "I would follow the rules and the itinerary agreed with the travel agency, and I would never pressure guests to buy anything or take them to shops that aren't on the schedule. Low-cost tours that depend on shopping commissions have hurt trust in Korean tourism, so I see it as part of my professional ethics to keep shopping transparent and optional. If a guest asks for shopping recommendations, I'll suggest places based on their needs, not on what benefits me. In the long run, honest guiding brings repeat visitors and good reviews, and that's the best reward for a guide.",
                 ko: "규정과 여행사와 합의한 일정을 따르고, 손님께 구매를 강요하거나 일정에 없는 상점에 데려가지 않겠습니다. 쇼핑 수수료에 의존하는 저가 관광은 한국 관광에 대한 신뢰를 떨어뜨려 왔기에, 쇼핑을 투명하고 선택 가능하게 유지하는 것을 직업윤리의 일부로 생각합니다. 손님이 쇼핑 장소를 추천해 달라고 하면 제 이익이 아니라 손님의 필요에 맞춰 추천하겠습니다. 길게 보면 정직한 안내가 재방문과 좋은 후기로 이어지고, 그것이 가이드에게 가장 큰 보상입니다." }
      },
      vocab: [["commission","수수료"],["forced shopping","강제 쇼핑"],["itinerary","여행 일정"],["transparent","투명한"],["optional","선택 가능한"],["repeat visitors","재방문객"]],
      follow: ["What would you do if your travel agency told you to take guests to extra shops?", "How do you think low-cost tours affect Korean tourism?", "What does 'professional ethics' mean to you?"] }
  ]
},
vocab: [
  { id: "v01", cat: "tour", en: "itinerary", ko: "여행 일정(표)", ex: "Let me go over today's itinerary." },
  { id: "v02", cat: "tour", en: "inbound tourism", ko: "인바운드 관광(외국인의 국내 관광)", ex: "Inbound tourism to Korea has grown thanks to K-culture." },
  { id: "v03", cat: "tour", en: "outbound tourism", ko: "아웃바운드 관광(내국인의 해외 관광)", ex: "Outbound tourism usually rises during long holidays." },
  { id: "v04", cat: "tour", en: "package tour", ko: "패키지 여행", ex: "This package tour includes meals and hotels." },
  { id: "v05", cat: "tour", en: "FIT (free independent traveler)", ko: "개별 자유 여행객", ex: "FITs often plan their own routes with apps." },
  { id: "v06", cat: "tour", en: "accommodation", ko: "숙박 시설", ex: "Your accommodation tonight is near Myeongdong." },
  { id: "v07", cat: "tour", en: "souvenir", ko: "기념품", ex: "Insadong is a great place to buy souvenirs." },
  { id: "v08", cat: "tour", en: "headcount", ko: "인원 점검", ex: "Let's do a quick headcount before we leave." },
  { id: "v09", cat: "tour", en: "meeting point", ko: "집결 장소", ex: "Our meeting point is in front of the main gate." },
  { id: "v10", cat: "tour", en: "currency exchange", ko: "환전", ex: "There is a currency exchange booth on the first floor." },
  { id: "v11", cat: "tour", en: "dietary restriction", ko: "식이 제한", ex: "Please tell me if you have any dietary restrictions." },
  { id: "v12", cat: "tour", en: "jet lag", ko: "시차로 인한 피로", ex: "Get some rest tonight to recover from jet lag." },
  { id: "v13", cat: "history", en: "dynasty", ko: "왕조", ex: "The Joseon Dynasty lasted for about 500 years." },
  { id: "v14", cat: "history", en: "the Three Kingdoms period", ko: "삼국 시대", ex: "Goguryeo, Baekje, and Silla competed during the Three Kingdoms period." },
  { id: "v15", cat: "history", en: "Unified Silla", ko: "통일신라", ex: "Seokguram was built during the Unified Silla period." },
  { id: "v16", cat: "history", en: "proclaim", ko: "반포하다, 선포하다", ex: "King Sejong proclaimed Hangeul in 1446." },
  { id: "v17", cat: "history", en: "invasion", ko: "침략", ex: "Many palaces were burned during the Japanese invasions of 1592." },
  { id: "v18", cat: "history", en: "independence movement", ko: "독립운동", ex: "The March 1st Movement was a nationwide independence movement." },
  { id: "v19", cat: "history", en: "Confucianism", ko: "유교", ex: "Joseon society was deeply influenced by Confucianism." },
  { id: "v20", cat: "history", en: "ancestral rite", ko: "제사, 차례", ex: "Families hold an ancestral rite on Chuseok morning." },
  { id: "v21", cat: "history", en: "the Japanese colonial period", ko: "일제 강점기", ex: "This building dates from the Japanese colonial period." },
  { id: "v22", cat: "history", en: "provisional government", ko: "임시정부", ex: "The Provisional Government of the Republic of Korea was founded in Shanghai in 1919." },
  { id: "v23", cat: "arch", en: "throne hall", ko: "정전(正殿)", ex: "Geunjeongjeon is the throne hall of Gyeongbokgung." },
  { id: "v24", cat: "arch", en: "pavilion", ko: "누각, 정자", ex: "Gyeonghoeru Pavilion was used for royal banquets." },
  { id: "v25", cat: "arch", en: "pagoda", ko: "탑", ex: "Bulguksa has two famous stone pagodas." },
  { id: "v26", cat: "arch", en: "grotto", ko: "석굴", ex: "Seokguram is an artificial stone grotto." },
  { id: "v27", cat: "arch", en: "fortress wall", ko: "성곽", ex: "You can walk along the fortress wall of Hwaseong." },
  { id: "v28", cat: "arch", en: "royal tomb", ko: "왕릉", ex: "The royal tombs of the Joseon Dynasty are a World Heritage Site." },
  { id: "v29", cat: "arch", en: "eaves", ko: "처마", ex: "Look at the gentle curve of the eaves." },
  { id: "v30", cat: "arch", en: "dancheong", ko: "단청(전통 채색 장식)", ex: "Dancheong protects the wood and shows the building's status." },
  { id: "v31", cat: "arch", en: "ondol (floor heating)", ko: "온돌", ex: "Ondol heats the room from the floor." },
  { id: "v32", cat: "arch", en: "relic", ko: "유물", ex: "These relics were found in an ancient tomb." },
  { id: "v33", cat: "arch", en: "World Heritage Site", ko: "세계유산", ex: "Jongmyo Shrine became a World Heritage Site in 1995." },
  { id: "v34", cat: "arch", en: "royal ancestral shrine", ko: "종묘", ex: "Jongmyo is the royal ancestral shrine of the Joseon Dynasty." }
],
vocabCats: { tour: "관광 전문용어", history: "역사 표현", arch: "문화재·건축" }
};
