const copy = {
  ko: {
    services: "서비스", tech: "개발 기술", language: "사이트 언어", statusNav: "서비스 상태",
    studio: "우주라이크", intro: "Mac과 iPhone에서 자주 하는 일을 더 쉽게.",
    live: "서비스 중", ended: "서비스 종료",
    namerIOS: "iOS 출시", namerMacOS: "macOS 준비 중", namerStore: "iOS 앱 다운로드",
    namerTitle: "한글 파일 이름,\n깨지기 전에 한 번에.",
    namerDescription: "‘보고서.pdf’를 보냈는데 ‘ㅂㅗㄱㅗㅅㅓ.pdf’로 보인 적 있나요? 파일과 폴더를 골라 원본 이름만 바꾸고, 파일을 바로 공유할 수 있어요.",
    before: "자소분리된 이름", after: "변경한 이름",
    namerImage: "자소분리된 한글 파일 이름을 미리 보고 파일 두 개를 선택한 iPhone 화면",
    translate: "화면에서 원하는 부분을 고르면 원문 위에 번역문이 나오는 Mac 앱.",
    mbti: "16가지 성격의 AI 상담사와 대화하는 온디바이스 상담 앱.",
    appStore: "App Store에서 보기", endedDescription: "App Store 공개 배포를 종료한 앱입니다.",
    privacy: "자소분리멈춰 개인정보 처리방침"
  },
  en: {
    services: "Services", tech: "Technology", language: "Site language", statusNav: "Service status",
    studio: "UZULIKE", intro: "Making everyday tasks easier on Mac and iPhone.",
    live: "Available", ended: "Discontinued",
    namerIOS: "Available on iOS", namerMacOS: "macOS version in development", namerStore: "Download for iOS",
    namerTitle: "Korean filenames,\nready to share.",
    namerDescription: "Korean letters can appear separated when you send a file. Select files and folders to fix their original names, then share the files without making copies.",
    before: "Separated letters", after: "Renamed",
    namerImage: "iPhone screen previewing separated Korean filename letters with two files selected",
    translate: "Select an area of your Mac screen to see a translation over the original.",
    mbti: "Chat with one of 16 on-device AI counselors, each with a different personality.",
    appStore: "View on the App Store", endedDescription: "These apps are no longer available on the App Store.",
    privacy: "자소분리멈춰 privacy policy (Korean)"
  },
  ja: {
    services: "サービス", tech: "開発技術", language: "サイトの言語", statusNav: "サービスの提供状況",
    studio: "UZULIKE", intro: "MacとiPhoneでの日々の作業を、もっと簡単に。",
    live: "提供中", ended: "提供終了",
    namerIOS: "iOS版 配信中", namerMacOS: "macOS版 準備中", namerStore: "iOS版をダウンロード",
    namerTitle: "ハングルのファイル名を\n整えてから共有。",
    namerDescription: "送ったファイル名のハングルが分かれて表示されることがあります。ファイルやフォルダを選んで元の名前を整え、コピーを作らずにファイルを共有できます。",
    before: "分かれた文字", after: "変更後の名前",
    namerImage: "分かれたハングルのファイル名を確認し、ファイルを2つ選択したiPhoneの画面",
    translate: "Macの画面で範囲を選ぶと、元のテキストの上に翻訳文を表示します。",
    mbti: "16の性格タイプのAIカウンセラーと、デバイス上で会話できます。",
    appStore: "App Storeで見る", endedDescription: "App Storeでの配信を終了したアプリです。",
    privacy: "자소분리멈춰のプライバシーポリシー（韓国語）"
  },
  zh: {
    services: "服务", tech: "开发技术", language: "网站语言", statusNav: "服务状态",
    studio: "UZULIKE", intro: "让 Mac 和 iPhone 上的日常操作更简单。",
    live: "提供中", ended: "已停止提供",
    namerIOS: "iOS 版已上线", namerMacOS: "macOS 版筹备中", namerStore: "下载 iOS 版",
    namerTitle: "整理韩文文件名，\n再分享。",
    namerDescription: "分享后，文件名里的韩文字母可能分开显示。选择文件和文件夹即可调整原名称，并直接分享文件，无需创建副本。",
    before: "字母分开的名称", after: "调整后的名称",
    namerImage: "iPhone 上预览拆开的韩文文件名并选中两个文件",
    translate: "选择 Mac 屏幕上的区域，译文会显示在原文上方。",
    mbti: "与 16 种不同性格的 AI 咨询师对话，在设备上运行。",
    appStore: "在 App Store 查看", endedDescription: "这些应用已在 App Store 停止公开提供。",
    privacy: "자소분리멈춰 隐私政策（韩语）"
  }
};

const language = document.querySelector("#site-language");
language.addEventListener("change", () => {
  const translations = copy[language.value];
  document.documentElement.lang = language.value === "zh" ? "zh-Hans" : language.value;
  document.querySelectorAll("[data-copy]").forEach(element => {
    element.textContent = translations[element.dataset.copy];
  });
  document.querySelectorAll("[data-copy-label]").forEach(element => {
    element.setAttribute("aria-label", translations[element.dataset.copyLabel]);
  });
  document.querySelectorAll("[data-copy-alt]").forEach(element => {
    element.alt = translations[element.dataset.copyAlt];
  });
});
