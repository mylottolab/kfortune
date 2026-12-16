# Ask Dosa(도사님께 물어봐) 아이폰 앱

askdosa.com 화면을 띄우는 Capacitor 껍데기 + 애플 결제(StoreKit 2). 한국전통운세 아이폰 앱과 같은 방식입니다.
빌드는 Codemagic — 저장소(mylottolab/askdosa) 맨 위의 `codemagic.yaml` (working_directory: app-ios).

- 번들 ID: **com.weaveapp.askdosa**
- 인앱 상품(소모성) 8개: ad_ctt1 · ad_ctt2 · ad_ctv1 · ad_ctv2 · ad_cvt1 · ad_cvt2 · ad_cvv1 · ad_cvv2 (이름 · 가격은 app-android/README.md 표와 같음)
- 결제 확인: 서버 /api/fortune/apple/verify (한국전통운세와 같은 「앱 내 구입 키」를 씀 — 따로 할 일 없음)
- 마이크: 말로 묻는 상담에서만 (Info.plist 설명 들어 있음)

## 처음 한 번
1. Apple Developer → Identifiers → **+** → App IDs → Bundle ID `com.weaveapp.askdosa` (In-App Purchase 켜기)
2. App Store Connect → 나의 앱 → **+ 신규 앱** → 이름 `도사님께 물어봐 - AI 역술가 사주 상담`, 번들 ID 위의 것, SKU `askdosa`
3. 앱 내 구입 → **소모성** 8개 (제품 ID는 위와 똑같이)
4. Codemagic → Add application → GitHub `mylottolab/askdosa` → 워크플로 **Ask Dosa iOS → App Store Connect** → Start new build
   (애플 열쇠 이름은 한국전통운세와 같은 `Codemagic`)
