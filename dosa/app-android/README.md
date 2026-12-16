# Ask Dosa(도사님께 물어봐) 안드로이드 앱 (com.weaveapp.askdosa)

한국전통운세 앱 껍데기를 그대로 쓰고 **여는 주소(askdosa.com) · 이름 · 아이콘 · 결제 상품 이름(ad_…)** 만 바꿨습니다.
화면은 https://askdosa.com 을 그대로 불러오므로, 화면을 고쳐도 앱을 다시 올릴 필요가 없습니다.

- 스토어 이름: **도사님께 물어봐 - AI 역술가 사주 상담** (영어: Ask Dosa - AI Saju Fortune Teller)
- 홈 화면 이름: Ask Dosa (휴대폰이 한국어면 「도사님께 물어봐」)
- 아이콘: 갓 + 問, 어두운 나무색
- 결제: 구글 플레이 (한 번 사는 상품 8개, 아래). 앱 안에서는 카드 · PayPal 결제가 보이지 않습니다.
- 마이크: 말로 묻는 상담에만 씁니다(RECORD_AUDIO).
- 버전: 1 (1.0.0)

## 1. 앱 만들기 (처음 한 번)
1. GitHub 의 **mylottolab/askdosa** → Code → Download ZIP → 풀기
2. 풀린 폴더 안의 `app-android` 폴더를 통째로 `C:\askdosa-app` 으로 복사
3. Android Studio → Open → `C:\askdosa-app` → Sync 가 끝날 때까지 기다림
4. Build → Generate Signed App Bundle or APK → Android App Bundle → Next
5. 서명 키 — 🔴 **새 앱이라 이번 한 번만 `Create new...`**
   - Key store path: `C:\keys\askdosa-upload.jks` (⚠ 다른 앱의 키를 고르지 마세요)
   - 비밀번호 · Alias(`askdosa`)는 직접 정하고 **안전한 곳에 적어 두세요. 채팅에는 쓰지 마세요.**
   - ⚠ 다음 업데이트부터는 언제나 **Choose existing → `C:\keys\askdosa-upload.jks`**
6. release → Create → `C:\askdosa-app\app\release\app-release.aab`

## 2. 플레이 콘솔
1. 앱 만들기 — 이름 `도사님께 물어봐 - AI 역술가 사주 상담`, 기본 언어 한국어, 앱 · 무료
2. 테스트 → 내부 테스트 에 `app-release.aab` 올리기
3. 수익 창출 → 제품 → 인앱 상품(한 번 사는 상품) 8개 — 이름 · 번호가 정확해야 합니다

   | 제품 ID | 이름 | 가격 |
   |---|---|---|
   | `ad_ctt1` | AI 역술가 상담 · 글로 묻고 글로 받기 · 중급 | ₩6,600 |
   | `ad_ctt2` | AI 역술가 상담 · 글로 묻고 글로 받기 · 상급 | ₩8,800 |
   | `ad_ctv1` | AI 역술가 상담 · 글로 묻고 목소리로 듣기 · 중급 | ₩9,900 |
   | `ad_ctv2` | AI 역술가 상담 · 글로 묻고 목소리로 듣기 · 상급 | ₩13,200 |
   | `ad_cvt1` | AI 역술가 상담 · 말로 묻고 글로 받기 · 중급 | ₩9,900 |
   | `ad_cvt2` | AI 역술가 상담 · 말로 묻고 글로 받기 · 상급 | ₩13,200 |
   | `ad_cvv1` | AI 역술가 상담 · 말로 묻고 목소리로 듣기 · 중급 | ₩13,200 |
   | `ad_cvv2` | AI 역술가 상담 · 말로 묻고 목소리로 듣기 · 상급 | ₩16,500 |

   8개 모두 **활성화**. 다른 나라 가격은 플레이 콘솔이 자동으로 바꿔 줍니다.
4. 사용자 및 권한 → 한국전통운세 결제를 확인하는 그 **서비스 계정**에 이 앱(Ask Dosa)도
   **재무 데이터 보기 · 주문 및 구독 관리** 권한을 줍니다. (안 주면 결제 확인이 실패합니다)

서버(Render)는 따로 할 일이 없습니다. (com.weaveapp.askdosa 를 이미 알고 있습니다)

## 3. 시험
내부 테스트 + 라이선스 테스트에 본인 구글 계정을 넣으면 실제 돈이 나가지 않는 시험 결제가 됩니다.
상담 결제 후 번호표 · 접수지 화면이 바로 열리면 성공입니다.

## 파일 지도
- `app/src/main/java/com/weaveapp/askdosa/MainActivity.java` — 앱 시작, 결제 플러그인 붙이기
- `app/src/main/java/com/weaveapp/askdosa/KFBilling.java` — 구글 결제 (영수증 확인은 서버가 함)
- `app/src/main/assets/capacitor.config.json` — 여는 주소 · 인터넷이 끊겼을 때 화면(public/offline.html)
- `app/src/main/res/` — 아이콘 · 첫 화면 그림 · 언어별 앱 이름
