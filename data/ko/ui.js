/* 화면 글자 (한국어) */
(window.KF_TXT = window.KF_TXT || {}).ko = Object.assign((window.KF_TXT || {}).ko || {}, { ui: {
  app: '한국전통운세', lang: 'KO · 한국어',
  tabToday: '오늘', tabSaju: '사주', tabTojeong: '토정비결', tabMe: '나 · 가족',
  wTitle: '전통의 틀 위에 새로 쓴\n한국 운세 지침', wLead: '매일 아침 무엇을 하면 좋을지, 한 줄로 알려 드립니다.', wF: ['오늘·이번 주 운세 — 무료', '평생 사주 · 10년 대운', '토정비결 144괘 · 열두 달', '궁합 · 물어보세요 ○△✕'], wStart: '시작하기', wLang: '언어',
  close: '닫기', startKicker: '처음 한 번만', startTitle: '태어난 때를 알려 주세요',
  startLead: '사주는 태어난 해·달·날·시, 네 기둥으로 세웁니다. 한 번 넣으면 모든 운세에 쓰여요.',
  startTag: '전통의 틀 위에 우리만의 새로운 해석 — 오늘 무엇을 할지 알려 드리는 운세 지침',
  name: '부를 이름', namePh: '예: 민지', birth: '생년월일', solar: '양력', lunar: '음력', leap: '윤달',
  time: '태어난 시간', timeUnknown: '모름', timeHint: '시간을 모르면 여섯 글자로 풀어요',
  gender: '성별', female: '여성', male: '남성', place: '태어난 곳', placeHint: '해외에서 태어났다면 그 도시를 고르세요. 그곳 시간으로 계산해요.',
  build: '내 사주 세우기', privacy: '생년월일은 이 휴대폰에만 둡니다.',
  errDate: '날짜를 다시 확인해 주세요.',
  hello: '{name}님, 오늘은', todayMore: '오늘의 운세 자세히 보기', oneLine: '오늘의 한 줄', total: '총운',
  mySaju: '나의 사주', dm: '일간',
  mSaju: '사주팔자', mSajuS: '평생 풀이', mToj: '{y} 토정비결', mTojS: '{gz}년 열두 달', mWeek: '주간 운세', mYear: '올해 운세', mYearS: '들어오는 기운',
  mGung: '궁합', mGungS: '곧 열려요', mGungS2: '두 사람의 인연', mAsk: '물어보세요', mAskS: '집을 팔까? 합격할까? 저 사람이 맞을까? — ○ △ ✕로 바로 답해 드려요', gungLock: '두 사람의 이야기 전체와 돈 궁합 · 앞날을 풀어 드려요', askLock: '이유와 가장 좋은 때까지 알려 드려요', mAbout: '사주란?', mAboutS: '한국 문화 안내',
  todayTitle: '오늘의 운세', storyTitle: '오늘의 이야기', timeTitle: '시간대별', bestSlot: '가장 좋음',
  lucky: '오늘의 행운', color: '색', number: '숫자', direction: '방향', doIt: '해 보세요', avoid: '조심하세요',
  lotto: '행운의 숫자로 이번 주 로또 번호 만들기 ›', areasTitle: '분야별 자세히', areasLock: '재물 · 일 · 대인 · 애정 · 건강, 다섯 분야를 모두 풀어 드려요',
  subscribeAll: '전부 열어 보기',
  weekTitle: '주간 운세', weekStory: '이번 주 이야기', weekMore: '요일별 자세히 보기 (1년 이용권)', best: '최고',
  sajuTitle: '사주팔자 · 평생 풀이', pillarsH: ['時 시주', '日 일주 · 나', '月 월주', '年 연주'], tapHint: '글자를 누르면 뜻과 읽는 법이 나와요',
  fiveTitle: '오행', none: '없음', daeunTitle: '10년마다 바뀌는 큰 흐름 · 대운', now: '지금', age: '{n}세',
  deeper: '더 깊이 보기', openSaju: '평생 사주 전체 풀이 열기', openSajuS: '한 번 열면 평생 다시 볼 수 있어요 · 1년 이용권이면 무료',
  tojTitle: '{y} {gz}년 토정비결', tojSub: '음력 생일로 뽑은 한 해의 괘', gwae: '{raw}괘 · 144괘 중 {code}번째', up: '상괘', mid: '중괘', low: '하괘',
  tojYear: '한 해 총평', tojMonths: '열두 달 운세 흐름', tojMore: '나머지 달 더 보기', tojLast: '작년({y}) 토정비결 · 맞았는지 돌아보기', free: '무료',
  tojAbout: '토정비결이란? 조선 중기 토정 이지함(1517~1578) 선생이 지었다고 전하는 한 해 운세서입니다. 음력 생년월일로 세 자리 수를 얻어 144괘 중 하나를 뽑고, 정월부터 섣달까지 달마다의 운을 봅니다.',
  monthShort: ['정', '이', '삼', '사', '오', '유', '칠', '팔', '구', '시', '동', '섣'],
  monthNames: ['정월', '이월', '삼월', '사월', '오월', '유월', '칠월', '팔월', '구월', '시월', '동짓달', '섣달'],
  payTitle: '운세 전부 열기', payYear: '1년 이용권', payBest: '가장 많이 골라요', payPer: '/ 1년',
  payF: ['오늘의 운세 · 주간 운세 다섯 분야 전부, 매일', '평생 사주 전체 풀이 + 10년 대운', '올해 운세 · 토정비결 열두 달', '가족 · 친구 5명까지 함께 보기'],
  payStart: '1년 이용권 시작하기', payOne: '하나만 필요하다면 · 한 번 보기', paySaju: '평생 사주 풀이', paySajuS: '한 번 열면 평생 다시 보기', payToj: '{y} 토정비결', payTojS: '총평 + 열두 달, 그해 내내',
  payNote: '앱에서는 앱스토어 · 구글플레이 결제로, 홈페이지에서는 카드 · 간편결제(이니시스)나 페이팔로 낼 수 있어요. 다른 기기에서는 같은 이메일로 「구매 복원」을 하시면 열립니다.',
  restore: '구매 복원', terms: '이용약관', privacyL: '개인정보', autoRenew: '1년 이용권은 한 번 결제로 1년 동안 쓰며, 자동으로 연장되지 않습니다.',
  meTitle: '나 · 가족', add: '+ 가족 · 친구 추가', use: '이 사람으로 보기', del: '지우기', current: '지금 보는 사람',
  aboutTitle: '사주란? · 한국 문화 안내', langTitle: '언어 고르기', soon: '곧',
  aboutBody: '한국 사람들은 태어난 해·달·날·시를 네 개의 기둥(四柱)으로 세우고, 기둥마다 하늘의 글자 하나와 땅의 글자 하나를 붙여 모두 여덟 글자(八字)로 사람의 기질을 읽어 왔습니다.',
  stemsL: '하늘의 글자 10', branchesL: '땅의 글자 12', fiveL: '다섯 기운', cycle: '나무는 불을 살리고, 불은 흙을, 흙은 쇠를, 쇠는 물을, 물은 다시 나무를 살립니다',
  hanjaNote: '어떤 언어로 보든 여덟 글자는 한자 그대로, 읽는 법과 뜻을 함께 보여 드려요.',
  ten: ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'],
  stemRead: ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'], branchRead: ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'],
  wdFull: ['월', '화', '수', '목', '금', '토', '일'], dateFmt: '{y}년 {m}월 {d}일 {wd}요일', dayOf: '일', soonOpen: '준비 중이에요'
}});

/* 1년 이용권 · 본인 포함 4명 */
(function (u) { Object.assign(u, {"subClaim": "{name}님을 1년 이용권에 등록 · 남은 자리 {n}명", "subClaimNote": "1년 이용권은 본인 포함 {n}명까지 볼 수 있어요. 한 번 등록한 사람은 바꿀 수 없어요.", "subFull": "1년 이용권 {n}명 자리가 다 찼어요. 이 분은 따로 열 수 있어요.", "subBadge": "이용권", "subSeats": "1년 이용권 · {k}/{n}명 등록 · {d}까지", "rG": "앱(구글 플레이)에서 사셨다면 이메일 없이, 구글이 보낸 영수증 메일의 주문번호(GPA.로 시작)만 넣으세요."}); if (u.payF) u.payF = u.payF.slice(0, 3).concat(["본인 포함 4명까지 함께 보기"]); })(window.KF_TXT["ko"].ui);

/* 출력 · 공유 · 구매 · 밤 모드 */
Object.assign(window.KF_TXT["ko"].ui, {"shop": "구매", "print": "출력·PDF", "share": "공유하기", "copied": "복사했어요. 카카오톡·부름누름·바로너·가림콜·단톡방 등 원하는 곳에 붙여 넣으세요.", "themeL": "화면 밝기", "themeN": ["자동", "낮", "밤"], "shareFrom": "한국전통운세에서 본 나의 운세", "printApp": "앱에서는 「공유하기」로 보내거나, 홈페이지(koreanfortune.kr)에서 출력·PDF 저장을 할 수 있어요."});

/* 토정비결 앞날의 해 */
Object.assign(window.KF_TXT["ko"].ui, {"tojPick": "다른 해의 토정비결 보기", "tojBuyY": "{y}년 토정비결 열기", "tojFutureNote": "앞날의 해는 그해 토정비결을 따로 열어야 합니다. 1년 이용권에는 올해 토정비결이 들어 있어요."});

Object.assign(window.KF_TXT["ko"].ui, { getApp: "앱으로 받기" });
Object.assign(window.KF_TXT["ko"].ui, {"pdfSave": "PDF로 저장", "pdfSaveApp": "이 화면을 PDF 파일로 만들어 휴대폰에 바로 저장합니다 (안드로이드: 다운로드 폴더 · 아이폰: 「파일에 저장」).", "pdfSaveWeb": "이 화면을 PDF 파일로 만들어 바로 내려받습니다.", "printNow": "인쇄하기", "printNowS": "기기의 인쇄 화면이 열립니다. 프린터를 고르거나 「PDF로 저장」을 고를 수도 있어요.", "pdfMaking": "PDF를 만드는 중입니다… 잠시만 기다려 주세요.", "pdfSaved": "다운로드 폴더에 PDF를 저장했어요: {f}", "pdfDone": "PDF를 내려받았어요.", "pdfFail": "PDF를 만들지 못했어요. 잠시 후 다시 해 주세요.", "pdfViaPrint": "인쇄 화면에서 프린터 대신 「PDF로 저장」을 고르면 파일로 저장됩니다. 앱을 최신 버전으로 업데이트하면 바로 저장돼요.", "appOld": "앱을 최신 버전으로 업데이트하면 바로 인쇄 · 저장할 수 있어요.", "shareMaking": "공유 링크를 만드는 중…", "shareView": "공유받은 운세 · 보기 전용", "shareLinkL": "👉 화면 보기:"});
Object.assign(window.KF_TXT["ko"].ui, {"shopAll": "이용권 구매", "payMore": "더 많은 유료 운세", "payFrom": "{p}부터"});

Object.assign(window.KF_TXT["ko"].ui, {"tabMenu": "전체", "menuAll": "전체 메뉴", "gBasic": "기본 운세", "gPaid": "상담 · 판단", "gLife": "생활 운세", "gWest": "한국적 해석", "newB": "새로", "qCs": "AI 역술가", "qJg": "종합판단", "qTarot": "타로", "quickL": "바로가기"});
