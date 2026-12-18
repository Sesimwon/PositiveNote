/* =========================================================
   PositiveNote Website Script — Created by Sesimwon
   1. 5-language i18n (ko, en, ja, zh, es) with OS/Browser auto-detect
   2. Synced desktop header & mobile footer language selectors
   3. Interactive sticky-note preview
   4. Automatic GitHub Releases download link resolution
   ========================================================= */

(function () {
  const DEFAULT_REPO = 'Sesimwon/PositiveNote';
  const SUPPORTED = ['ko', 'en', 'ja', 'zh', 'es'];

  const I18N = {
    ko: {
      page_title: 'PositiveNote — 가볍고 안전한 Windows & Android 암호화 스티키 노트',
      privacy_page_title: '개인정보 처리방침 (Privacy Policy) — PositiveNote',
      nav_features: '주요 기능',
      nav_security: '보안 · 동기화',
      nav_download: '다운로드',
      nav_faq: '자주 묻는 질문',
      nav_privacy: '개인정보 처리방침',
      nav_cta_desktop: '무료 다운로드',
      nav_cta_mobile: '다운로드',
      nav_home: '← 홈으로',
      hero_pill: 'Windows 10/11 & Android 무료 배포 · 광고 없음',
      hero_h1: "깃털처럼 가벼운<br /><span class='highlight'>암호화 스티키 노트</span>",
      hero_desc: '바탕화면 어디든 붙여두는 2MB 초경량 Windows 네이티브 포스트잇과 Android 4×2 홈 위젯. 모든 메모는 내 기기에서 종단간 암호화(AES-256-GCM)되어 내 Google Drive로 안전하게 동기화됩니다.',
      hero_btn_win: '⬇ Windows 설치파일 다운로드',
      hero_btn_more: '무설치 ZIP · Android 보기',
      hero_meta_1: '✓ Windows 10/11 (64-bit)',
      hero_meta_2: '✓ Android 8.0 이상',
      hero_meta_3: '✓ 5개국어 지원 · Created by Sesimwon',
      demo_title: '오늘의 할 일',
      demo_body: '<strong>PositiveNote 체험해보기 ✨</strong><br />• 여기서 직접 글자를 입력해 보세요.<br />• <mark>형광펜</mark>과 <strong>부분 서식</strong>을 자유롭게!<br />• 상단 바를 <strong>더블클릭</strong>하면 깔끔하게 접힙니다.<br />• 위 색상 점을 눌러 테마를 바꿔보세요.',
      demo_encrypted: '🔒 SQLCipher 암호화됨',
      widget_1_title: '📌 주간 회의 안건',
      widget_1_body: 'Google Drive 증분 동기화 완료',
      widget_2_title: '🛒 장보기 메모',
      widget_2_body: '커피 원두, 우유, 사과, 빵',
      stat_1: '초경량 Windows 설치 파일',
      stat_2: 'C++/Win32 네이티브 메모리 점유',
      stat_3: '로컬 SQLCipher + 클라우드 E2EE',
      stat_4: '변경분만 주고받는 증분 동기화',
      feat_tag: '핵심 기능',
      feat_h2: '메모에 꼭 필요한 기능만, 상용 프로그램 수준으로',
      feat_p: '무거운 웹 기반 앱 대신 Windows C++/Win32와 Android Kotlin 네이티브로 직접 설계해 즉각적인 반응 속도를 제공합니다.',
      f1_h: '깃털처럼 가벼운 네이티브 속도',
      f1_p: 'Windows 부팅 시 자동 실행되어도 시스템에 부담이 없으며, 수십 개의 포스트잇을 띄워도 작업표시줄을 어지럽히지 않고 트레이로 깔끔하게 관리됩니다.',
      f2_h: '드래그 선택 서식 & 우클릭 툴바',
      f2_p: '원하는 단어만 드래그해 마우스 오른쪽 버튼으로 글꼴, 크기, 글자색, 형광펜, 굵게·기울임·밑줄, 체크박스, 현재 시간 삽입까지 한 번에 적용할 수 있습니다.',
      f3_h: '상단 바 더블클릭 접기 & 항상 위',
      f3_p: '작업 화면이 복잡할 때는 포스트잇 상단 바를 더블클릭해 제목 줄만 남겨 접어두고, 투명도 조절과 항상 위 고정으로 원하는 위치에 배치하세요.',
      f4_h: 'Android 1열 드래그 정렬 & 4×2 위젯',
      f4_p: '스마트폰에서 메모 순서를 드래그로 간편하게 바꿀 수 있으며, 가장 위에 배치한 핵심 메모 2개가 Android 홈 화면 4×2 위젯에 실시간 표시됩니다.',
      f5_h: '초고속 증분 Google Drive 동기화',
      f5_p: '메모가 수백 개 쌓여도 매번 전체를 내려받지 않고 변경된 메모만 선별 동기화합니다. 영구 삭제 시 드라이브에서도 깔끔하게 제거됩니다.',
      f6_h: '글로벌 5개국어 & 삭제 확인 보호',
      f6_p: '한국어·영어·일본어·중국어·스페인어를 설정에서 즉시 전환할 수 있으며, 보관함·휴지통·삭제 확인 팝업과 암호화 백업을 지원합니다.',
      sec_tag: 'ZERO-KNOWLEDGE 보안',
      sec_h2: '개발자도, 구글도 읽을 수 없는 종단간 암호화(E2EE)',
      sec_p: 'PositiveNote는 별도의 개발자 서버를 두지 않습니다. 모든 메모는 내 PC·스마트폰 내부에서 암호화되며, 동기화 시에도 본인 계정의 Google Drive 숨김 앱 폴더(<code>drive.appdata</code>)에만 암호문 형태로 저장됩니다.',
      sec_li1: '로컬 DB: SQLCipher v4 + Windows DPAPI / Android Keystore 키 보호',
      sec_li2: '클라우드 동기화: PBKDF2-SHA256 (120,000회) + AES-256-GCM 암호화',
      sec_li3: '최소 권한 원칙: 내 드라이브의 다른 파일에는 절대 접근하지 않음',
      sec_s1_h: '기기 내부 암호화 저장',
      sec_s1_p: 'SQLCipher v4 Vault (Windows · Android)',
      sec_s2_h: '동기화 비밀번호로 E2EE 봉인',
      sec_s2_p: 'AES-256-GCM + AAD 무결성 검증 ({uuid}.enc)',
      sec_s3_h: '내 Google Drive 전용 숨김 폴더',
      sec_s3_p: 'drive.appdata · 변경분만 초고속 증분 동기화',
      dl_tag: '무료 다운로드',
      dl_h2: '지금 바로 PositiveNote v1.0.0 시작하기',
      dl_p: '광고, 구독료, 기능 제한 없이 개인 및 업무용으로 자유롭게 사용하실 수 있습니다.',
      dl_rec: '추천',
      dl_msi_p: '가장 간편한 정식 설치 버전입니다. 시작 메뉴 등록 및 Windows 부팅 시 자동 실행이 기본 설정됩니다.',
      dl_msi_btn: '⬇ Windows 설치파일 (.msi)',
      dl_zip_p: '설치 과정 없이 압축만 풀면 바로 실행되는 무설치 포터블 버전입니다. USB나 회사 PC에서 간편하게 사용하세요.',
      dl_zip_btn: '⬇ 무설치 포터블 (.zip)',
      dl_apk_p: '드래그 순서 정렬, 4×2 홈 화면 위젯, 5개국어 지원 및 Windows와 동일한 E2EE Google Drive 동기화를 제공합니다.',
      dl_apk_btn: '⬇ Android 앱 (.apk)',
      dl_note_pre: '전체 릴리즈 목록 및 버전 히스토리는 ',
      dl_note_link: 'GitHub Releases 페이지',
      dl_note_post: '에서 확인하실 수 있습니다.',
      faq_h2: '자주 묻는 질문',
      faq1_q: 'Google Drive 동기화를 하면 내 구글 드라이브 폴더가 지저분해지나요?',
      faq1_a: '아니요. PositiveNote는 Google Drive의 앱 전용 숨김 공간(appDataFolder)만 사용하므로 사용자님의 일반 드라이브 화면에는 파일이 노출되지 않으며, 다른 파일에도 일절 접근하지 않습니다.',
      faq2_q: '동기화 비밀번호를 잊어버리면 어떻게 되나요?',
      faq2_a: '종단간 암호화(E2EE) 방식이므로 개발자도 비밀번호를 알거나 복구할 수 없습니다. 다만 기존 기기에 로컬 메모가 남아 있다면 설정에서 새 비밀번호를 지정해 다시 동기화할 수 있습니다.',
      faq3_q: 'Windows 설치 시 SmartScreen 경고가 뜨는 이유는 무엇인가요?',
      faq3_a: "개인 개발자(Sesimwon)가 무료로 배포하는 신규 프로그램은 Microsoft EV 코드 서명 인증서가 없을 때 SmartScreen 안내가 표시될 수 있습니다. '추가 정보' → '실행'을 눌러 안전하게 설치하실 수 있습니다.",
      faq4_q: 'Windows에서 메모 글자 크기를 빠르게 조절하는 단축키가 있나요?',
      faq4_a: '네! 원하는 텍스트를 선택한 뒤 Ctrl + Shift + > (크게) / Ctrl + Shift + < (작게), 또는 Ctrl + ] / Ctrl + [ 로 즉시 글자 크기를 조절할 수 있습니다.',
      footer_contact: '문의하기',
      footer_home: '홈으로',
      // Privacy page
      priv_h1: '개인정보 처리방침 (Privacy Policy)',
      priv_sub: '시행일: 2026년 12월 18일 · 서비스명: PositiveNote (Windows / Android) · 개발자: Sesimwon',
      priv_sum: '핵심 요약: PositiveNote는 개발자 서버로 사용자의 메모나 개인정보를 일절 수집·전송·판매하지 않습니다. 모든 메모는 사용자 기기에 암호화 저장되며, Google Drive 동기화를 선택할 경우에도 사용자 본인의 Google Drive 앱 전용 숨김 폴더에만 종단간 암호화(AES-256-GCM) 상태로 저장됩니다.',
      priv_1_h: '1. 수집하는 개인정보 및 저장 방식',
      priv_1_p: "PositiveNote(이하 '앱')는 회원가입이나 별도의 백엔드 서버를 운영하지 않습니다.",
      priv_1_li1: '로컬 데이터: 사용자가 작성한 메모, 서식, 색상, 정렬 순서, 설정 정보는 오직 사용자의 Windows PC 또는 Android 기기 내부의 암호화된 SQLite(SQLCipher v4) 데이터베이스에만 저장됩니다.',
      priv_1_li2: '광고 및 추적기 없음: 앱은 제3자 광고 SDK, 행동 추적기 또는 원격 분석(Analytics) 도구를 포함하지 않습니다.',
      priv_2_h: '2. Google Drive API 사용 및 제한적 사용 준수',
      priv_2_p: "사용자가 선택적으로 'Google Drive E2EE 동기화' 기능을 활성화하는 경우, 앱은 Google OAuth 2.0 인증을 통해 아래의 최소 권한만 요청합니다.",
      priv_2_li1: '요청 권한(Scope): https://www.googleapis.com/auth/drive.appdata (앱 전용 숨김 폴더 접근 권한)',
      priv_2_li2: '접근 범위 제한: 앱은 사용자의 Google Drive에 저장된 일반 문서, 사진, 기타 폴더를 조회·수정·삭제할 수 없으며, 오직 PositiveNote 자신이 생성한 암호화 파일({uuid}.enc)만 읽고 씁니다.',
      priv_2_li3: 'Google API 서비스 사용자 데이터 정책 준수: PositiveNote가 Google API로부터 수신한 정보의 사용 및 다른 앱으로의 전송은 제한적 사용(Limited Use) 요구사항을 포함하여 Google API 서비스 사용자 데이터 정책을 준수합니다.',
      priv_3_h: '3. 종단간 암호화(E2EE) 및 보안 조치',
      priv_3_li1: '기기 로컬 보호: 로컬 DB 암호화 키는 Windows DPAPI 또는 Android Keystore를 통해 운영체제 수준에서 안전하게 보호됩니다.',
      priv_3_li2: '동기화 암호화: 클라우드 업로드 전 사용자가 설정한 동기화 비밀번호를 기반으로 PBKDF2-SHA256(120,000회) 키 유도 및 AES-256-GCM 암호화를 수행합니다. 동기화 비밀번호는 외부 서버로 전송되지 않습니다.',
      priv_4_h: '4. 데이터의 삭제 및 사용자 통제권',
      priv_4_li1: '메모 영구 삭제: 앱 내 휴지통에서 메모를 영구 삭제하고 동기화를 실행하면, 사용자의 Google Drive 앱 폴더에서도 해당 암호화 파일이 영구 삭제됩니다.',
      priv_4_li2: '계정 연동 해제: 앱의 설정 화면에서 언제든 Google 계정 연동을 해제할 수 있으며, Google 계정 보안 설정에서 PositiveNote의 접근 권한을 직접 철회하거나 Google Drive 설정 → 앱 관리에서 숨김 데이터를 일괄 삭제할 수 있습니다.',
      priv_5_h: '5. 문의처 (Contact)',
      priv_5_p: '개인정보 처리방침 또는 앱 보안과 관련한 문의사항은 아래 연락처로 보내주시기 바랍니다.',
      priv_dev: '개발자 / 운영자:',
      priv_email: '이메일:',
    },
    en: {
      page_title: 'PositiveNote — Featherlight Encrypted Sticky Notes for Windows & Android',
      privacy_page_title: 'Privacy Policy — PositiveNote',
      nav_features: 'Features',
      nav_security: 'Security & Sync',
      nav_download: 'Download',
      nav_faq: 'FAQ',
      nav_privacy: 'Privacy Policy',
      nav_cta_desktop: 'Free Download',
      nav_cta_mobile: 'Download',
      nav_home: '← Home',
      hero_pill: 'Free for Windows 10/11 & Android · Zero Ads',
      hero_h1: "Featherlight, <span class='highlight'>Encrypted</span><br />Sticky Notes",
      hero_desc: 'A 2MB native Windows sticky note app paired with an Android 4×2 home screen widget. Every note is locally encrypted with SQLCipher and end-to-end encrypted (AES-256-GCM) before syncing to your private Google Drive.',
      hero_btn_win: '⬇ Download for Windows',
      hero_btn_more: 'Portable ZIP & Android',
      hero_meta_1: '✓ Windows 10/11 (64-bit)',
      hero_meta_2: '✓ Android 8.0+',
      hero_meta_3: '✓ 5 Languages · Created by Sesimwon',
      demo_title: "Today's Plan",
      demo_body: '<strong>Try PositiveNote ✨</strong><br />• Type directly inside this note.<br />• Style text with <mark>highlighters</mark> & <strong>rich formatting</strong>!<br />• <strong>Double-click</strong> the top bar to roll it up.<br />• Click the color dots above to switch themes.',
      demo_encrypted: '🔒 SQLCipher Encrypted',
      widget_1_title: '📌 Weekly Sync',
      widget_1_body: 'Google Drive incremental sync done',
      widget_2_title: '🛒 Groceries',
      widget_2_body: 'Coffee beans, Milk, Apples, Bread',
      stat_1: 'Ultra-light Windows Installer',
      stat_2: 'Native C++/Win32 RAM Usage',
      stat_3: 'Local SQLCipher + Cloud E2EE',
      stat_4: 'Fast Incremental Cloud Sync',
      feat_tag: 'FEATURES',
      feat_h2: 'Everything You Need in a Sticky Note, Perfected',
      feat_p: 'Built natively with C++/Win32 for Windows and Kotlin for Android—delivering instant startup and effortless responsiveness.',
      f1_h: 'Featherlight Native Speed',
      f1_p: 'Starts silently with Windows using minimal RAM. Keep dozens of sticky notes floating on your desktop without cluttering the taskbar.',
      f2_h: 'Rich Selection Formatting',
      f2_p: 'Select any phrase and right-click to style font, size, text color, highlighters, bold/italic/underline, checkboxes, and timestamps instantly.',
      f3_h: 'Roll-Up Collapse & Always-on-Top',
      f3_p: 'Double-click any sticky note header to roll it up neatly. Adjust window opacity and pin important notes always on top.',
      f4_h: 'Android List & 4×2 Home Widget',
      f4_p: 'Drag to reorder your notes in a clean 1-column list. Your top 2 priority notes automatically appear on the 4×2 Android home screen widget.',
      f5_h: 'Incremental Google Drive Sync',
      f5_p: 'Only modified notes are transferred using Drive metadata timestamps—keeping sync fast even with hundreds of notes, with clean delete propagation.',
      f6_h: '5 Languages & Delete Protection',
      f6_p: 'Switch instantly between Korean, English, Japanese, Chinese, and Spanish in Settings. Includes Archive, Trash, delete confirmation, and .enc backups.',
      sec_tag: 'ZERO-KNOWLEDGE SECURITY',
      sec_h2: 'End-to-End Encryption That Only You Can Unlock',
      sec_p: 'PositiveNote runs with zero developer servers. Your notes are encrypted locally on your device and synced as opaque ciphertext inside your private Google Drive <code>drive.appdata</code> folder.',
      sec_li1: 'Local Vault: SQLCipher v4 protected by Windows DPAPI & Android Keystore',
      sec_li2: 'Cloud Sync: PBKDF2-SHA256 (120,000 iterations) + AES-256-GCM',
      sec_li3: 'Least Privilege: Never accesses any other files in your Google Drive',
      sec_s1_h: 'Encrypted Local Storage',
      sec_s1_p: 'SQLCipher v4 Vault (Windows & Android)',
      sec_s2_h: 'E2EE Seal with Sync Passphrase',
      sec_s2_p: 'AES-256-GCM + AAD Integrity ({uuid}.enc)',
      sec_s3_h: 'Private Google Drive appDataFolder',
      sec_s3_p: 'drive.appdata · Fast Incremental Delta Sync',
      dl_tag: 'DOWNLOAD',
      dl_h2: 'Get PositiveNote v1.0.0 Free',
      dl_p: 'Completely free with no ads, no subscriptions, and no feature paywalls.',
      dl_rec: 'RECOMMENDED',
      dl_msi_p: 'Standard Windows installer with Start Menu shortcut and automatic launch at Windows startup.',
      dl_msi_btn: '⬇ Download Installer (.msi)',
      dl_zip_p: 'No installation required. Simply extract the ZIP archive and run PositiveNote.exe immediately.',
      dl_zip_btn: '⬇ Download Portable (.zip)',
      dl_apk_p: 'Native Kotlin app with drag-to-reorder notes, 4×2 home widget, 5 languages, and E2EE Google Drive sync.',
      dl_apk_btn: '⬇ Download Android (.apk)',
      dl_note_pre: 'View all releases and version history on ',
      dl_note_link: 'GitHub Releases',
      dl_note_post: '.',
      faq_h2: 'Frequently Asked Questions',
      faq1_q: 'Will Google Drive sync clutter my Drive folders?',
      faq1_a: 'No. PositiveNote uses only the hidden Google Drive appDataFolder, so your main Drive view stays completely clean and untouched.',
      faq2_q: 'What happens if I forget my sync passphrase?',
      faq2_a: 'Because PositiveNote uses true end-to-end encryption, even the developer cannot recover your passphrase. If your notes are still on an existing device, you can set a new passphrase and re-sync.',
      faq3_q: 'Why does Windows SmartScreen show a warning on first install?',
      faq3_a: "Newly published freeware without an expensive EV code-signing certificate may trigger a Windows SmartScreen notice. Click 'More info' → 'Run anyway' to proceed safely.",
      faq4_q: 'Are there keyboard shortcuts for resizing text on Windows?',
      faq4_a: 'Yes! Select text and press Ctrl + Shift + > / Ctrl + Shift + < (or Ctrl + ] / Ctrl + [) to increase or decrease font size immediately.',
      footer_contact: 'Contact',
      footer_home: 'Home',
      priv_h1: 'Privacy Policy',
      priv_sub: 'Effective Date: December 18, 2026 · Application: PositiveNote (Windows / Android) · Developer: Sesimwon',
      priv_sum: 'Summary: PositiveNote does not collect, transmit, or sell your notes or personal data to any developer server. All notes are stored encrypted on your device, and optional Google Drive sync stores only end-to-end encrypted (AES-256-GCM) files inside your own private Google Drive appDataFolder.',
      priv_1_h: '1. Data Collection & Local Storage',
      priv_1_p: "PositiveNote ('the App') requires no account registration and operates no developer-hosted backend servers.",
      priv_1_li1: 'Local Data: Your notes, formatting, colors, sort order, and settings are stored solely inside an encrypted SQLite (SQLCipher v4) database on your Windows PC or Android device.',
      priv_1_li2: 'No Ads or Trackers: The App contains no third-party advertising SDKs, trackers, or telemetry/analytics services.',
      priv_2_h: '2. Google Drive API & Limited Use Disclosure',
      priv_2_p: "If you optionally enable 'Google Drive E2EE Sync', the App requests only the minimal scope via Google OAuth 2.0:",
      priv_2_li1: 'Requested Scope: https://www.googleapis.com/auth/drive.appdata (hidden app-specific folder only)',
      priv_2_li2: 'Strict Scope Boundary: The App cannot view, modify, or delete any other files or folders in your Google Drive—it accesses only its own encrypted {uuid}.enc files.',
      priv_2_li3: "Google API Services User Data Policy Compliance: PositiveNote's use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.",
      priv_3_h: '3. End-to-End Encryption & Security',
      priv_3_li1: 'Device-Level Key Protection: Local database keys are protected by Windows DPAPI and Android Keystore.',
      priv_3_li2: 'Sync Encryption: Before upload, notes are encrypted client-side using PBKDF2-SHA256 (120,000 iterations) and AES-256-GCM derived from your sync passphrase. Your passphrase is never transmitted externally.',
      priv_4_h: '4. Data Deletion & User Control',
      priv_4_li1: 'Permanent Note Deletion: Permanently deleting a note from Trash and syncing removes the corresponding encrypted file from your Google Drive appDataFolder.',
      priv_4_li2: 'Revoking Access: You can disconnect your Google account inside App Settings at any time, revoke access via Google Account Permissions, or delete all hidden app data in Google Drive Settings → Manage Apps.',
      priv_5_h: '5. Contact',
      priv_5_p: 'If you have any questions regarding this Privacy Policy or security practices, please contact us:',
      priv_dev: 'Developer:',
      priv_email: 'Email:',
    },
    ja: {
      page_title: 'PositiveNote — 軽量で安全な Windows・Android 暗号化付箋メモ',
      privacy_page_title: 'プライバシーポリシー — PositiveNote',
      nav_features: '主な機能',
      nav_security: 'セキュリティ・同期',
      nav_download: 'ダウンロード',
      nav_faq: 'よくある質問',
      nav_privacy: 'プライバシーポリシー',
      nav_cta_desktop: '無料ダウンロード',
      nav_cta_mobile: '入手',
      nav_home: '← ホーム',
      hero_pill: 'Windows 10/11 & Android 無料配布・広告なし',
      hero_h1: "羽のように軽い<br /><span class='highlight'>暗号化付箋メモ</span>",
      hero_desc: 'デスクトップに貼れる 2MB 超軽量の Windows ネイティブ付箋と Android 4×2 ウィジェット。すべてのメモは SQLCipher でローカル暗号化され、Google Drive へ安全に E2EE 同期されます。',
      hero_btn_win: '⬇ Windows 版をダウンロード',
      hero_btn_more: 'ポータブル ZIP・Android 版',
      hero_meta_1: '✓ Windows 10/11 (64-bit)',
      hero_meta_2: '✓ Android 8.0 以上',
      hero_meta_3: '✓ 5言語対応 · Created by Sesimwon',
      demo_title: '今日のタスク',
      demo_body: '<strong>PositiveNote を体験 ✨</strong><br />• ここに直接文字を入力できます。<br />• <mark>蛍光ペン</mark>や<strong>部分書式</strong>も自由自在！<br />• 上部バーを<strong>ダブルクリック</strong>で折りたたみ。<br />• 上の丸をクリックして色を変更できます。',
      demo_encrypted: '🔒 SQLCipher 暗号化済み',
      widget_1_title: '📌 週次ミーティング',
      widget_1_body: 'Google Drive 差分同期完了',
      widget_2_title: '🛒 買い物リスト',
      widget_2_body: 'コーヒー豆、牛乳、りんご、パン',
      stat_1: '超軽量 Windows インストーラー',
      stat_2: 'C++/Win32 ネイティブ省メモリ',
      stat_3: 'SQLCipher + クラウド E2EE',
      stat_4: '変更分だけの高速差分同期',
      feat_tag: '主な機能',
      feat_h2: '付箋メモに必要な機能だけを、商用クオリティで',
      feat_p: '重い Web ベースではなく Windows C++/Win32 と Android Kotlin ネイティブで設計し、瞬時に反応します。',
      f1_h: '羽のように軽いネイティブ動作',
      f1_p: 'Windows 起動時に自動起動しても負荷が少なく、多数の付箋を開いてもタスクバーを汚さずトレイで管理できます。',
      f2_h: '選択範囲の書式設定 & 右クリックメニュー',
      f2_p: '文字をドラッグして右クリックするだけで、フォント・サイズ・文字色・蛍光ペン・チェックボックス・日時挿入まで一括適用。',
      f3_h: 'ダブルクリック折りたたみ & 最前面固定',
      f3_p: 'ヘッダーをダブルクリックしてタイトル行だけに折りたたみ可能。不透明度調整と最前面固定にも対応。',
      f4_h: 'Android ドラッグ並び替え & 4×2 ウィジェット',
      f4_p: 'スマホでメモ順をドラッグで簡単に変更でき、上位2件のメモがホーム画面の 4×2 ウィジェットに自動表示されます。',
      f5_h: '超高速 Google Drive 差分同期',
      f5_p: 'メモが増えても変更分だけを高速に同期。ゴミ箱から完全削除したメモはドライブからもクリーンに削除されます。',
      f6_h: '5言語対応 & 削除確認ガード',
      f6_p: '設定から日本語・韓国語・英語・中国語・スペイン語を即座に切替可能。アーカイブ、削除確認、暗号化バックアップ完備。',
      sec_tag: 'ZERO-KNOWLEDGE セキュリティ',
      sec_h2: '開発者も Google も読めないエンドツーエンド暗号化',
      sec_p: 'PositiveNote は開発者サーバーを一切持ちません。メモは端末内で暗号化され、ご自身の Google Drive 非表示アプリ領域 (<code>drive.appdata</code>) のみに暗号文として保存されます。',
      sec_li1: 'ローカル保護: SQLCipher v4 + Windows DPAPI / Android Keystore',
      sec_li2: 'クラウド同期: PBKDF2-SHA256 (12万回) + AES-256-GCM 暗号化',
      sec_li3: '最小権限: Google Drive 内の他のファイルには一切アクセスしません',
      sec_s1_h: '端末内での暗号化保存',
      sec_s1_p: 'SQLCipher v4 Vault (Windows・Android)',
      sec_s2_h: '同期パスフレーズで E2EE 封印',
      sec_s2_p: 'AES-256-GCM + AAD 改ざん検証 ({uuid}.enc)',
      sec_s3_h: 'Google Drive 専用非表示領域',
      sec_s3_p: 'drive.appdata · 高速差分同期',
      dl_tag: '無料ダウンロード',
      dl_h2: '今すぐ PositiveNote v1.0.0 を始める',
      dl_p: '広告・サブスクリプション・機能制限なしで完全無料でお使いいただけます。',
      dl_rec: 'おすすめ',
      dl_msi_p: '最も簡単な標準インストーラー版。スタートメニュー登録と Windows 起動時の自動起動に対応。',
      dl_msi_btn: '⬇ Windows インストーラー (.msi)',
      dl_zip_p: 'インストール不要で解凍するだけですぐ使えるポータブル版。USB やサブ PC に最適です。',
      dl_zip_btn: '⬇ ポータブル版 (.zip)',
      dl_apk_p: 'ドラッグ並び替え、4×2 ウィジェット、5言語対応、Windows 版と同じ E2EE 同期を搭載。',
      dl_apk_btn: '⬇ Android アプリ (.apk)',
      dl_note_pre: 'すべてのリリース一覧は ',
      dl_note_link: 'GitHub Releases',
      dl_note_post: ' で確認できます。',
      faq_h2: 'よくある質問',
      faq1_q: 'Google Drive 同期でドライブ内が散らかりませんか？',
      faq1_a: 'いいえ。Google Drive のアプリ専用非表示領域 (appDataFolder) のみを使用するため、通常のドライブ画面にはファイルが表示されません。',
      faq2_q: '同期パスワードを忘れた場合はどうなりますか？',
      faq2_a: '完全なエンドツーエンド暗号化のため開発者も復元できません。既存端末にメモが残っている場合は、新しいパスワードで再同期できます。',
      faq3_q: 'Windows インストール時に SmartScreen 警告が出るのはなぜですか？',
      faq3_a: '個人開発者 (Sesimwon) の無料ソフトは EV 証明書がないため初回に案内が表示される場合があります。「詳細情報」→「実行」で安全にインストールできます。',
      faq4_q: 'Windows で文字サイズを変えるショートカットはありますか？',
      faq4_a: 'はい。文字を選択して Ctrl + Shift + > / Ctrl + Shift + <（または Ctrl + ] / Ctrl + [）で即座に変更できます。',
      footer_contact: 'お問い合わせ',
      footer_home: 'ホーム',
      priv_h1: 'プライバシーポリシー (Privacy Policy)',
      priv_sub: '施行日: 2026年12月18日 · アプリ名: PositiveNote (Windows / Android) · 開発者: Sesimwon',
      priv_sum: '概要: PositiveNote はユーザーのメモや個人情報を開発者サーバーへ一切収集・送信しません。すべてのメモは端末内で暗号化され、Google Drive 同期時もユーザー自身の非表示アプリ領域のみに E2EE 暗号文として保存されます。',
      priv_1_h: '1. データ収集およびローカル保存',
      priv_1_p: 'PositiveNote は会員登録不要で、開発者管理のバックエンドサーバーを運用しません。',
      priv_1_li1: 'ローカルデータ: メモ・書式・設定はユーザーの Windows PC または Android 端末内の SQLCipher v4 データベースのみに保存されます。',
      priv_1_li2: '広告・追跡なし: 第三者広告 SDK や行動トラッキング・解析ツールは一切含まれません。',
      priv_2_h: '2. Google Drive API の利用および制限的使用の遵守',
      priv_2_p: 'ユーザーが任意で Google Drive E2EE 同期を有効にした場合のみ、以下の最小権限を要求します。',
      priv_2_li1: '要求権限 (Scope): https://www.googleapis.com/auth/drive.appdata（アプリ専用非表示フォルダのみ）',
      priv_2_li2: 'アクセス制限: 他のドキュメントや写真には一切アクセスできず、PositiveNote が作成した暗号化ファイル ({uuid}.enc) のみを読み書きします。',
      priv_2_li3: 'Google API サービスユーザーデータポリシー遵守: PositiveNote による Google API データの使用および転送は、制限的使用 (Limited Use) 要件を含む Google API サービスユーザーデータポリシーに準拠します。',
      priv_3_h: '3. エンドツーエンド暗号化とセキュリティ',
      priv_3_li1: '端末保護: ローカル DB 鍵は Windows DPAPI および Android Keystore により安全に保護されます。',
      priv_3_li2: '同期暗号化: PBKDF2-SHA256 (12万回) と AES-256-GCM により端末側で暗号化してからアップロードします。',
      priv_4_h: '4. データの削除とユーザー管理',
      priv_4_li1: '完全削除: ゴミ箱から完全削除して同期すると、Google Drive アプリ領域からも該当ファイルが完全削除されます。',
      priv_4_li2: '連携解除: アプリ設定または Google アカウントのセキュリティ設定からいつでもアクセス権を取り消せます。',
      priv_5_h: '5. お問い合わせ',
      priv_5_p: 'プライバシーポリシーに関するお問い合わせは以下までご連絡ください。',
      priv_dev: '開発者:',
      priv_email: 'メール:',
    },
    zh: {
      page_title: 'PositiveNote — 轻量安全的 Windows & Android 加密桌面便签',
      privacy_page_title: '隐私政策 (Privacy Policy) — PositiveNote',
      nav_features: '核心功能',
      nav_security: '安全与同步',
      nav_download: '下载',
      nav_faq: '常见问题',
      nav_privacy: '隐私政策',
      nav_cta_desktop: '免费下载',
      nav_cta_mobile: '下载',
      nav_home: '← 返回首页',
      hero_pill: 'Windows 10/11 & Android 免费开源体验 · 无广告',
      hero_h1: "轻如羽毛的<br /><span class='highlight'>加密桌面便签</span>",
      hero_desc: '仅 2MB 的原生 Windows 桌面便签与 Android 4×2 桌面小组件。所有便签均在本地通过 SQLCipher 加密，并采用 AES-256-GCM 端到端加密同步至您的 Google Drive。',
      hero_btn_win: '⬇ 下载 Windows 安装版',
      hero_btn_more: '免安装 ZIP · Android 版',
      hero_meta_1: '✓ Windows 10/11 (64位)',
      hero_meta_2: '✓ Android 8.0 及以上',
      hero_meta_3: '✓ 支持5种语言 · Created by Sesimwon',
      demo_title: '今日待办',
      demo_body: '<strong>在线体验 PositiveNote ✨</strong><br />• 可直接在此输入文字体验。<br />• 支持<mark>荧光高亮</mark>与<strong>局部文字样式</strong>！<br />• <strong>双击</strong>顶部栏即可优雅折叠。<br />• 点击上方圆点切换主题颜色。',
      demo_encrypted: '🔒 SQLCipher 已加密',
      widget_1_title: '📌 每周会议议题',
      widget_1_body: 'Google Drive 增量同步已完成',
      widget_2_title: '🛒 购物清单',
      widget_2_body: '咖啡豆、牛奶、苹果、面包',
      stat_1: '超轻量 Windows 安装包',
      stat_2: 'C++/Win32 原生极低内存占用',
      stat_3: '本地 SQLCipher + 云端 E2EE',
      stat_4: '仅传输变更内容的增量同步',
      feat_tag: '核心功能',
      feat_h2: '恰到好处的便签功能，商业级打磨体验',
      feat_p: '摒弃笨重的网页套壳，采用 Windows C++/Win32 与 Android Kotlin 原生开发，瞬间启动、丝滑流畅。',
      f1_h: '原生超轻量运行速度',
      f1_p: '开机自启毫无负担，桌面贴满便签也不会占满任务栏，托盘一键显示或隐藏所有便签。',
      f2_h: '局部选区样式 & 右键工具栏',
      f2_p: '选中任意文字右键即可调整字体、字号、颜色、荧光笔、粗体/斜体/下划线、待办勾选框及时间戳。',
      f3_h: '双击折叠 & 窗口置顶',
      f3_p: '双击便签标题栏即可收起正文，支持 40%~100% 透明度调节与窗口始终置顶。',
      f4_h: 'Android 拖拽排序 & 4×2 小组件',
      f4_p: '单列直观列表支持拖拽排序，排在最前的 2 条重要便签将实时显示在 Android 4×2 桌面小组件中。',
      f5_h: '极速 Google Drive 增量同步',
      f5_p: '即便拥有数百条便签，也仅同步发生变更的条目；彻底删除的便签也会同步从云端清理。',
      f6_h: '5国语言切换 & 误删保护',
      f6_p: '设置中一键切换中/韩/英/日/西语，提供归档、回收站、删除确认弹窗及 .enc 本地加密备份。',
      sec_tag: '零知识加密安全',
      sec_h2: '开发者与谷歌都无法读取的端到端加密 (E2EE)',
      sec_p: 'PositiveNote 不设任何开发者服务器。便签在本地加密存储，同步时也仅以密文形式保存在您个人 Google Drive 的隐藏应用目录 (<code>drive.appdata</code>) 中。',
      sec_li1: '本地保护：SQLCipher v4 + Windows DPAPI / Android Keystore',
      sec_li2: '云端同步：PBKDF2-SHA256 (120,000次) + AES-256-GCM 加密',
      sec_li3: '最小权限原则：绝不访问您 Google Drive 中的任何其他文件',
      sec_s1_h: '设备本地加密保险库',
      sec_s1_p: 'SQLCipher v4 Vault (Windows · Android)',
      sec_s2_h: '使用同步密码进行 E2EE 封装',
      sec_s2_p: 'AES-256-GCM + AAD 完整性校验 ({uuid}.enc)',
      sec_s3_h: 'Google Drive 专属隐藏目录',
      sec_s3_p: 'drive.appdata · 极速增量同步',
      dl_tag: '免费下载',
      dl_h2: '立即开始使用 PositiveNote v1.0.0',
      dl_p: '完全免费，无广告、无订阅、无功能限制，个人与办公均可自由使用。',
      dl_rec: '推荐',
      dl_msi_p: '标准 Windows 安装程序，自动创建开始菜单快捷方式并配置开机自启。',
      dl_msi_btn: '⬇ Windows 安装包 (.msi)',
      dl_zip_p: '免安装绿色便携版，解压后直接运行 PositiveNote.exe，适合 U 盘或办公电脑。',
      dl_zip_btn: '⬇ 绿色免安装版 (.zip)',
      dl_apk_p: '原生 Kotlin 应用，支持拖拽排序、4×2 桌面小组件、5国语言及 Google Drive E2EE 同步。',
      dl_apk_btn: '⬇ Android 安装包 (.apk)',
      dl_note_pre: '查看全部发布版本与历史记录请访问 ',
      dl_note_link: 'GitHub Releases',
      dl_note_post: '。',
      faq_h2: '常见问题',
      faq1_q: '开启 Google Drive 同步会让我的网盘变得杂乱吗？',
      faq1_a: '不会。PositiveNote 仅使用 Google Drive 的应用专用隐藏空间 (appDataFolder)，不会出现在您的普通网盘目录中，也无法访问其他文件。',
      faq2_q: '忘记同步密码怎么办？',
      faq2_a: '由于采用真正的端到端加密，开发者也无法找回密码。若原有设备上仍保留本地便签，您可以设置新密码重新同步。',
      faq3_q: 'Windows 安装时为什么会出现 SmartScreen 提示？',
      faq3_a: '个人开发者 (Sesimwon) 免费发布的软件因未购买昂贵的 EV 签名证书，首次安装可能出现提示，点击“更多信息”→“仍要运行”即可安全安装。',
      faq4_q: 'Windows 版有快速调整字号的快捷键吗？',
      faq4_a: '有！选中文字后按 Ctrl + Shift + > / Ctrl + Shift + <（或 Ctrl + ] / Ctrl + [）即可立即放大或缩小字号。',
      footer_contact: '联系我们',
      footer_home: '首页',
      priv_h1: '隐私政策 (Privacy Policy)',
      priv_sub: '生效日期: 2026年12月18日 · 应用名称: PositiveNote (Windows / Android) · 开发者: Sesimwon',
      priv_sum: '核心摘要：PositiveNote 绝不向任何开发者服务器收集、传输或出售您的便签或个人信息。所有数据均在您的设备本地加密存储，Google Drive 同步也仅将端到端加密密文保存在您本人的隐藏应用目录中。',
      priv_1_h: '1. 数据收集与本地存储',
      priv_1_p: 'PositiveNote 无需注册账号，不运营任何开发者后端服务器。',
      priv_1_li1: '本地数据：您的便签、样式、排序和设置仅存储在您 Windows 或 Android 设备上的 SQLCipher v4 加密数据库中。',
      priv_1_li2: '无广告与追踪：应用不包含任何第三方广告 SDK、追踪器或遥测分析工具。',
      priv_2_h: '2. Google Drive API 使用与受限使用声明',
      priv_2_p: '当您选择启用 Google Drive E2EE 同步时，应用仅通过 OAuth 2.0 请求以下最小权限：',
      priv_2_li1: '请求权限 (Scope): https://www.googleapis.com/auth/drive.appdata（仅限应用隐藏目录）',
      priv_2_li2: '严格边界：应用无法查看、修改或删除您 Google Drive 中的任何其他文档或照片，仅读写自身生成的加密文件 ({uuid}.enc)。',
      priv_2_li3: '遵守 Google API 服务用户数据政策：PositiveNote 对从 Google API 接收信息的使用与传输严格遵守 Google API 服务用户数据政策（包括“受限使用”要求）。',
      priv_3_h: '3. 端到端加密与安全措施',
      priv_3_li1: '设备级保护：本地数据库密钥受 Windows DPAPI 与 Android Keystore 系统级保护。',
      priv_3_li2: '同步加密：上传前在客户端通过 PBKDF2-SHA256 (120,000次) 与 AES-256-GCM 加密，密码绝不外传。',
      priv_4_h: '4. 数据删除与用户控制权',
      priv_4_li1: '永久删除：在回收站永久删除便签并同步后，Google Drive 隐藏目录中的对应密文也会同步永久删除。',
      priv_4_li2: '撤销授权：您可随时在应用设置中断开 Google 账户，或在 Google 账户权限设置中撤销访问权。',
      priv_5_h: '5. 联系方式',
      priv_5_p: '如对本隐私政策或安全机制有任何疑问，请联系我们：',
      priv_dev: '开发者：',
      priv_email: '邮箱：',
    },
    es: {
      page_title: 'PositiveNote — Notas adhesivas cifradas para Windows y Android',
      privacy_page_title: 'Política de privacidad — PositiveNote',
      nav_features: 'Funciones',
      nav_security: 'Seguridad',
      nav_download: 'Descargar',
      nav_faq: 'Preguntas',
      nav_privacy: 'Privacidad',
      nav_cta_desktop: 'Descarga gratis',
      nav_cta_mobile: 'Descargar',
      nav_home: '← Inicio',
      hero_pill: 'Gratis para Windows 10/11 y Android · Sin anuncios',
      hero_h1: "Notas adhesivas <span class='highlight'>cifradas</span><br />y ultraligeras",
      hero_desc: 'Notas adhesivas nativas de 2 MB para Windows y widget 4×2 para Android. Cada nota se cifra localmente con SQLCipher y de extremo a extremo (AES-256-GCM) al sincronizar con tu Google Drive.',
      hero_btn_win: '⬇ Descargar para Windows',
      hero_btn_more: 'ZIP portátil y Android',
      hero_meta_1: '✓ Windows 10/11 (64 bits)',
      hero_meta_2: '✓ Android 8.0+',
      hero_meta_3: '✓ 5 idiomas · Created by Sesimwon',
      demo_title: 'Plan de hoy',
      demo_body: '<strong>Prueba PositiveNote ✨</strong><br />• Escribe directamente en esta nota.<br />• Usa <mark>resaltador</mark> y <strong>formato enriquecido</strong>.<br />• Haz <strong>doble clic</strong> en la barra para plegar.<br />• Pulsa los círculos arriba para cambiar de color.',
      demo_encrypted: '🔒 Cifrado SQLCipher',
      widget_1_title: '📌 Reunión semanal',
      widget_1_body: 'Sincronización Google Drive lista',
      widget_2_title: '🛒 Compras',
      widget_2_body: 'Café, leche, manzanas, pan',
      stat_1: 'Instalador Windows ultraligero',
      stat_2: 'Memoria nativa C++/Win32',
      stat_3: 'SQLCipher local + E2EE nube',
      stat_4: 'Sincronización incremental rápida',
      feat_tag: 'FUNCIONES',
      feat_h2: 'Todo lo esencial en notas adhesivas, perfeccionado',
      feat_p: 'Desarrollado de forma nativa en C++/Win32 para Windows y Kotlin para Android para una respuesta instantánea.',
      f1_h: 'Velocidad nativa ultraligera',
      f1_p: 'Se inicia con Windows consumiendo mínima memoria y mantiene la barra de tareas limpia desde la bandeja del sistema.',
      f2_h: 'Formato por selección y menú contextual',
      f2_p: 'Selecciona cualquier texto y haz clic derecho para cambiar fuente, tamaño, color, resaltado, casillas y fecha/hora.',
      f3_h: 'Plegado rápido y siempre visible',
      f3_p: 'Haz doble clic en el encabezado para plegar la nota, ajusta la opacidad y fíjala siempre sobre otras ventanas.',
      f4_h: 'Lista reordenable y widget 4×2 en Android',
      f4_p: 'Arrastra tus notas para ordenarlas; las 2 primeras aparecen automáticamente en tu widget 4×2 de la pantalla de inicio.',
      f5_h: 'Sincronización incremental en Google Drive',
      f5_p: 'Transfiere solo las notas modificadas para sincronizar en milisegundos, eliminando también las borradas permanentemente.',
      f6_h: '5 idiomas y protección contra borrado',
      f6_p: 'Cambia al instante entre español, inglés, coreano, japonés y chino. Incluye archivo, papelera y copias cifradas .enc.',
      sec_tag: 'SEGURIDAD ZERO-KNOWLEDGE',
      sec_h2: 'Cifrado de extremo a extremo que solo tú puedes abrir',
      sec_p: 'PositiveNote no usa servidores propios. Tus notas se cifran en tu dispositivo y se guardan como texto cifrado únicamente en la carpeta oculta <code>drive.appdata</code> de tu Google Drive.',
      sec_li1: 'Bóveda local: SQLCipher v4 protegido con Windows DPAPI y Android Keystore',
      sec_li2: 'Nube E2EE: PBKDF2-SHA256 (120.000 iteraciones) + AES-256-GCM',
      sec_li3: 'Mínimo privilegio: Nunca accede a otros archivos de tu Google Drive',
      sec_s1_h: 'Almacenamiento local cifrado',
      sec_s1_p: 'SQLCipher v4 Vault (Windows y Android)',
      sec_s2_h: 'Sellado E2EE con contraseña',
      sec_s2_p: 'AES-256-GCM + verificación AAD ({uuid}.enc)',
      sec_s3_h: 'Carpeta oculta appDataFolder',
      sec_s3_p: 'drive.appdata · Sincronización incremental',
      dl_tag: 'DESCARGA GRATIS',
      dl_h2: 'Empieza hoy con PositiveNote v1.0.0',
      dl_p: 'Completamente gratis, sin anuncios, sin suscripciones ni límites.',
      dl_rec: 'RECOMENDADO',
      dl_msi_p: 'Instalador oficial para Windows con acceso directo e inicio automático al encender el PC.',
      dl_msi_btn: '⬇ Instalador Windows (.msi)',
      dl_zip_p: 'Sin instalación. Extrae el archivo ZIP y ejecuta PositiveNote.exe al instante.',
      dl_zip_btn: '⬇ Versión portátil (.zip)',
      dl_apk_p: 'App nativa en Kotlin con lista reordenable, widget 4×2, 5 idiomas y sincronización E2EE.',
      dl_apk_btn: '⬇ App Android (.apk)',
      dl_note_pre: 'Consulta todas las versiones en ',
      dl_note_link: 'GitHub Releases',
      dl_note_post: '.',
      faq_h2: 'Preguntas frecuentes',
      faq1_q: '¿La sincronización llenará de archivos mi Google Drive?',
      faq1_a: 'No. PositiveNote usa exclusivamente la carpeta oculta appDataFolder de Google Drive, manteniendo tu unidad limpia y privada.',
      faq2_q: '¿Qué pasa si olvido mi contraseña de sincronización?',
      faq2_a: 'Al ser cifrado real de extremo a extremo, ni siquiera el desarrollador puede recuperarla. Si conservas tus notas en un dispositivo, puedes configurar una nueva contraseña y sincronizar.',
      faq3_q: '¿Por qué Windows SmartScreen muestra un aviso al instalar?',
      faq3_a: "Los programas gratuitos independientes sin certificado EV costoso pueden mostrar un aviso inicial. Pulsa 'Más información' → 'Ejecutar de todas formas' para instalar de forma segura.",
      faq4_q: '¿Hay atajos para cambiar el tamaño de texto en Windows?',
      faq4_a: 'Sí: selecciona el texto y pulsa Ctrl + Shift + > / Ctrl + Shift + < (o Ctrl + ] / Ctrl + [).',
      footer_contact: 'Contacto',
      footer_home: 'Inicio',
      priv_h1: 'Política de privacidad',
      priv_sub: 'Vigente desde: 18 de diciembre de 2026 · App: PositiveNote (Windows / Android) · Desarrollador: Sesimwon',
      priv_sum: 'Resumen: PositiveNote no recopila, transmite ni vende tus notas o datos personales a ningún servidor del desarrollador. Todo se cifra localmente y la sincronización opcional usa únicamente tu propia carpeta oculta appDataFolder de Google Drive con cifrado AES-256-GCM.',
      priv_1_h: '1. Recopilación de datos y almacenamiento local',
      priv_1_p: 'PositiveNote no requiere registro ni opera servidores propios.',
      priv_1_li1: 'Datos locales: Tus notas, formato y ajustes se almacenan solo en una base SQLCipher v4 cifrada en tu dispositivo.',
      priv_1_li2: 'Sin anuncios ni rastreadores: La app no incluye SDKs de publicidad ni analíticas.',
      priv_2_h: '2. Uso de Google Drive API y política de uso limitado',
      priv_2_p: 'Si activas opcionalmente la sincronización con Google Drive, la app solicita solo el permiso mínimo mediante OAuth 2.0:',
      priv_2_li1: 'Permiso (Scope): https://www.googleapis.com/auth/drive.appdata (solo carpeta oculta de la app)',
      priv_2_li2: 'Límite estricto: No puede ver, modificar ni borrar otros archivos de tu Google Drive, solo sus propios archivos cifrados {uuid}.enc.',
      priv_2_li3: 'Cumplimiento de Google API Services User Data Policy: El uso y transferencia de datos recibidos de las API de Google cumple la Política de datos de usuario de los servicios API de Google, incluidos los requisitos de Uso Limitado.',
      priv_3_h: '3. Cifrado de extremo a extremo y seguridad',
      priv_3_li1: 'Protección del dispositivo: Las claves locales están protegidas con Windows DPAPI y Android Keystore.',
      priv_3_li2: 'Cifrado en sincronización: PBKDF2-SHA256 (120.000 iteraciones) + AES-256-GCM antes de subir a la nube.',
      priv_4_h: '4. Eliminación de datos y control del usuario',
      priv_4_li1: 'Eliminación permanente: Vaciar notas de la papelera y sincronizar elimina también el archivo cifrado en Google Drive.',
      priv_4_li2: 'Revocar acceso: Puedes desconectar tu cuenta en Ajustes o revocar el acceso desde la configuración de tu cuenta de Google en cualquier momento.',
      priv_5_h: '5. Contacto',
      priv_5_p: 'Si tienes dudas sobre esta Política de privacidad o la seguridad de la app, contáctanos:',
      priv_dev: 'Desarrollador:',
      priv_email: 'Correo:',
    },
  };

  function detectGitHubRepo() {
    const host = window.location.hostname || '';
    const path = window.location.pathname || '/';
    if (host.endsWith('.github.io')) {
      const user = host.replace('.github.io', '');
      const segments = path.split('/').filter(Boolean);
      const repo = segments.length > 0 ? segments[0] : `${user}.github.io`;
      return `${user}/${repo}`;
    }
    return DEFAULT_REPO;
  }

  function applyDownloadLinks() {
    const repo = detectGitHubRepo();
    const baseReleaseUrl = `https://github.com/${repo}/releases/latest/download`;
    const releasesPageUrl = `https://github.com/${repo}/releases`;

    document.querySelectorAll('[data-release-file]').forEach((el) => {
      const file = el.getAttribute('data-release-file');
      if (file) el.setAttribute('href', `${baseReleaseUrl}/${file}`);
    });
    document.querySelectorAll('[data-releases-page]').forEach((el) => {
      el.setAttribute('href', releasesPageUrl);
    });
  }

  function detectBrowserLang() {
    const navLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    if (navLang.startsWith('ko')) return 'ko';
    if (navLang.startsWith('ja')) return 'ja';
    if (navLang.startsWith('zh')) return 'zh';
    if (navLang.startsWith('es')) return 'es';
    return 'en';
  }

  function initLanguage() {
    const saved = localStorage.getItem('positivenote_web_lang');
    let current = (saved && SUPPORTED.includes(saved)) ? saved : detectBrowserLang();
    const selects = document.querySelectorAll('.lang-select');

    function apply(lang) {
      current = SUPPORTED.includes(lang) ? lang : 'en';
      document.documentElement.lang = current;
      const dict = I18N[current] || I18N.en;

      const isPrivacy = document.body.getAttribute('data-page') === 'privacy';
      document.title = isPrivacy ? dict.privacy_page_title : dict.page_title;

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (key && dict[key] !== undefined) {
          if (el.hasAttribute('data-html')) {
            el.innerHTML = dict[key];
          } else {
            el.textContent = dict[key];
          }
        }
      });

      selects.forEach((sel) => {
        if (sel.value !== current) sel.value = current;
      });
    }

    selects.forEach((sel) => {
      sel.addEventListener('change', (e) => {
        const chosen = e.target.value;
        localStorage.setItem('positivenote_web_lang', chosen);
        apply(chosen);
      });
    });

    apply(current);
  }

  function initStickyDemo() {
    const note = document.getElementById('stickyDemo');
    const header = document.getElementById('stickyHeader');
    const collapseIcon = document.getElementById('collapseIcon');
    if (!note || !header) return;

    const toggleCollapse = () => {
      note.classList.toggle('collapsed');
      if (collapseIcon) {
        collapseIcon.textContent = note.classList.contains('collapsed') ? '▸' : '▾';
      }
    };

    header.addEventListener('dblclick', toggleCollapse);
    if (collapseIcon) {
      collapseIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCollapse();
      });
    }

    document.querySelectorAll('.swatch').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const color = btn.getAttribute('data-color');
        if (color) {
          note.style.background = color;
          document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
          btn.classList.add('active');
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyDownloadLinks();
    initLanguage();
    initStickyDemo();
  });
})();
