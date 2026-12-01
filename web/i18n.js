(() => {
  const supported = ["zh-CN", "zh-TW", "en", "ja", "ko"];
  const aliases = {
    zh: "zh-CN",
    "zh-Hans": "zh-CN",
    "zh-Hant": "zh-TW",
    "en-US": "en",
    "en-GB": "en",
    "ja-JP": "ja",
    "ko-KR": "ko",
  };
  const dictionaries = {
    "zh-TW": {
      "媒体消息": "媒體訊息",
      "远程剪贴板": "遠端剪貼簿",
      "在这里粘贴文本，然后发送到远程桌面": "在此貼上文字，然後傳送至遠端桌面",
      "在远程 Windows 中选择“RemoteLink Printer”，完成后可在此预览、下载或删除。": "在遠端 Windows 中選擇「RemoteLink Printer」，完成後可在此預覽、下載或刪除。",
      "会话连接失败": "工作階段連線失敗",
      "会话连接中断，正在重连…": "工作階段中斷，正在重新連線…",
      "浏览器无法解码 H.264，请通过 HTTPS 使用支持 H.264 的浏览器。": "瀏覽器無法解碼 H.264，請透過 HTTPS 使用支援 H.264 的瀏覽器。",
      "点击画面启用声音": "點選畫面啟用聲音",
      "登录 RemoteLink": "登入 RemoteLink",
      用户名: "使用者名稱",
      密码: "密碼",
      登录: "登入",
      退出: "登出",
      退出登录: "登出",
      远程桌面连接: "遠端桌面連線",
      "正在连接网关…": "正在連線閘道…",
      选择计算机并输入登录信息: "選擇電腦並輸入登入資訊",
      计算机: "電腦",
      连接: "連線",
      设置: "設定",
      状态: "狀態",
      用户管理: "使用者管理",
      新建用户: "新增使用者",
      显示名称: "顯示名稱",
      初始密码: "初始密碼",
      创建: "建立",
      取消: "取消",
      重置密码: "重設密碼",
      停用: "停用",
      启用: "啟用",
      已启用: "已啟用",
      已停用: "已停用",
      目标主机: "目標主機",
      最近活动: "最近活動",
      服务状态: "服務狀態",
      活动会话: "使用中工作階段",
      信令连接: "信令連線",
      已编码帧: "已編碼影格",
      累计流量: "累計流量",
      累计丢帧: "累計丟幀",
      在线: "線上",
      空闲: "閒置",
      显示分辨率: "顯示解析度",
      语言: "語言",
      跟随系统: "跟隨系統",
      保存设置: "儲存設定",
      设置已保存: "設定已儲存",
      声音: "聲音",
      打印机: "印表機",
      文件管理: "檔案管理",
      全屏: "全螢幕",
      状态信息: "狀態資訊",
      "暂无活动记录。": "暫無活動記錄。",
      账户: "帳戶",
      无法连接网关: "無法連線閘道",
      请选择已授权连接: "請選擇已授權連線",
      "请确认网关服务已启动。": "請確認閘道服務已啟動。",
      连接协议: "連線協定",
    },
    en: {
      "媒体消息": "Media messages",
      "远程剪贴板": "Remote clipboard",
      "在这里粘贴文本，然后发送到远程桌面": "Paste text here to send it to the remote desktop",
      "在远程 Windows 中选择“RemoteLink Printer”，完成后可在此预览、下载或删除。": "Select “RemoteLink Printer” in Windows. You can then preview, download or delete the print job here.",
      "会话连接失败": "Session connection failed",
      "会话连接中断，正在重连…": "Session disconnected, reconnecting…",
      "浏览器无法解码 H.264，请通过 HTTPS 使用支持 H.264 的浏览器。": "H.264 decoding is unavailable. Open this page over HTTPS in a browser with H.264 support.",
      "点击画面启用声音": "Click the desktop to enable audio",
      "登录 RemoteLink": "Sign in to RemoteLink",
      用户名: "Username",
      密码: "Password",
      登录: "Sign in",
      退出: "Sign out",
      退出登录: "Sign out",
      远程桌面连接: "Remote Desktop Connection",
      "正在连接网关…": "Connecting to gateway…",
      选择计算机并输入登录信息: "Select a computer and enter credentials",
      计算机: "Computer",
      连接: "Connect",
      设置: "Settings",
      状态: "Status",
      用户管理: "User management",
      新建用户: "New user",
      显示名称: "Display name",
      初始密码: "Initial password",
      创建: "Create",
      取消: "Cancel",
      重置密码: "Reset password",
      停用: "Disable",
      启用: "Enable",
      已启用: "Enabled",
      已停用: "Disabled",
      目标主机: "Target hosts",
      最近活动: "Recent activity",
      服务状态: "Service status",
      活动会话: "Active sessions",
      信令连接: "Signaling connections",
      已编码帧: "Encoded frames",
      累计流量: "Total traffic",
      累计丢帧: "Dropped frames",
      在线: "Online",
      空闲: "Idle",
      显示分辨率: "Display resolution",
      语言: "Language",
      跟随系统: "Follow system",
      保存设置: "Save settings",
      设置已保存: "Settings saved",
      声音: "Audio",
      打印机: "Printer",
      文件管理: "Files",
      全屏: "Fullscreen",
      状态信息: "Statistics",
      "暂无活动记录。": "No recent activity.",
      账户: "Account",
      无法连接网关: "Unable to connect to the gateway",
      请选择已授权连接: "Select an authorized connection",
      "请选择已授权连接。": "Select an authorized connection.",
      "请确认网关服务已启动。": "Make sure the gateway service is running.",
      连接协议: "Connection protocols",
      清除凭据: "Clear credentials",
      在此浏览器保存这台主机的用户名和密码:
        "Save credentials for this computer in this browser",
      "连接后将在独立会话页面中打开远程桌面。凭据通过当前加密连接发送。":
        "The remote desktop opens in a separate session page. Credentials are sent over the encrypted connection.",
    },
    ja: {
      "媒体消息": "メディアメッセージ",
      "远程剪贴板": "リモートクリップボード",
      "在这里粘贴文本，然后发送到远程桌面": "ここにテキストを貼り付けてリモートデスクトップに送信します",
      "在远程 Windows 中选择“RemoteLink Printer”，完成后可在此预览、下载或删除。": "リモートの Windows で「RemoteLink Printer」を選択すると、ここで印刷ジョブをプレビュー、ダウンロード、削除できます。",
      "会话连接失败": "セッション接続に失敗",
      "会话连接中断，正在重连…": "セッション切断、再接続中…",
      "浏览器无法解码 H.264，请通过 HTTPS 使用支持 H.264 的浏览器。": "H.264 をデコードできません。HTTPS で H.264 対応ブラウザーを使用してください。",
      "点击画面启用声音": "画面をクリックして音声を有効にする",
      "登录 RemoteLink": "RemoteLink にログイン",
      用户名: "ユーザー名",
      密码: "パスワード",
      登录: "ログイン",
      退出: "ログアウト",
      退出登录: "ログアウト",
      远程桌面连接: "リモートデスクトップ接続",
      "正在连接网关…": "ゲートウェイに接続中…",
      选择计算机并输入登录信息: "コンピューターを選択してログイン情報を入力",
      计算机: "コンピューター",
      连接: "接続",
      设置: "設定",
      状态: "状態",
      用户管理: "ユーザー管理",
      新建用户: "ユーザーを追加",
      显示名称: "表示名",
      初始密码: "初期パスワード",
      创建: "作成",
      取消: "キャンセル",
      重置密码: "パスワードをリセット",
      停用: "無効化",
      启用: "有効化",
      已启用: "有効",
      已停用: "無効",
      目标主机: "接続先ホスト",
      最近活动: "最近のアクティビティ",
      服务状态: "サービス状態",
      活动会话: "アクティブセッション",
      信令连接: "シグナリング接続",
      已编码帧: "エンコード済みフレーム",
      累计流量: "累計通信量",
      累计丢帧: "累計ドロップ",
      在线: "オンライン",
      空闲: "待機中",
      显示分辨率: "画面解像度",
      语言: "言語",
      跟随系统: "システムに従う",
      保存设置: "設定を保存",
      设置已保存: "設定を保存しました",
      声音: "音声",
      打印机: "プリンター",
      文件管理: "ファイル",
      全屏: "全画面",
      状态信息: "統計情報",
      "暂无活动记录。": "最近のアクティビティはありません。",
      账户: "アカウント",
      无法连接网关: "ゲートウェイに接続できません",
      请选择已授权连接: "許可された接続を選択してください",
      "请确认网关服务已启动。": "ゲートウェイサービスが起動していることを確認してください。",
      连接协议: "接続プロトコル",
    },
    ko: {
      "媒体消息": "미디어 메시지",
      "远程剪贴板": "원격 클립보드",
      "在这里粘贴文本，然后发送到远程桌面": "여기에 텍스트를 붙여넣어 원격 데스크톱으로 보내세요",
      "在远程 Windows 中选择“RemoteLink Printer”，完成后可在此预览、下载或删除。": "원격 Windows에서 “RemoteLink Printer”를 선택하면 여기서 인쇄 작업을 미리 보거나 다운로드하거나 삭제할 수 있습니다.",
      "会话连接失败": "세션 연결 실패",
      "会话连接中断，正在重连…": "세션 연결 끊김, 재연결 중…",
      "浏览器无法解码 H.264，请通过 HTTPS 使用支持 H.264 的浏览器。": "H.264를 디코딩할 수 없습니다. HTTPS에서 H.264를 지원하는 브라우저를 사용하세요.",
      "点击画面启用声音": "화면을 클릭하여 소리 켜기",
      "登录 RemoteLink": "RemoteLink 로그인",
      用户名: "사용자 이름",
      密码: "비밀번호",
      登录: "로그인",
      退出: "로그아웃",
      退出登录: "로그아웃",
      远程桌面连接: "원격 데스크톱 연결",
      "正在连接网关…": "게이트웨이에 연결 중…",
      选择计算机并输入登录信息: "컴퓨터를 선택하고 로그인 정보를 입력하세요",
      计算机: "컴퓨터",
      连接: "연결",
      设置: "설정",
      状态: "상태",
      用户管理: "사용자 관리",
      新建用户: "새 사용자",
      显示名称: "표시 이름",
      初始密码: "초기 비밀번호",
      创建: "만들기",
      取消: "취소",
      重置密码: "비밀번호 재설정",
      停用: "비활성화",
      启用: "활성화",
      已启用: "활성",
      已停用: "비활성",
      目标主机: "대상 호스트",
      最近活动: "최근 활동",
      服务状态: "서비스 상태",
      活动会话: "활성 세션",
      信令连接: "시그널링 연결",
      已编码帧: "인코딩된 프레임",
      累计流量: "누적 트래픽",
      累计丢帧: "누적 드롭 프레임",
      在线: "온라인",
      空闲: "유휴",
      显示分辨率: "화면 해상도",
      语言: "언어",
      跟随系统: "시스템 설정 따르기",
      保存设置: "설정 저장",
      设置已保存: "설정이 저장되었습니다",
      声音: "오디오",
      打印机: "프린터",
      文件管理: "파일",
      全屏: "전체 화면",
      状态信息: "통계",
      "暂无活动记录。": "최근 활동이 없습니다.",
      账户: "계정",
      无法连接网关: "게이트웨이에 연결할 수 없습니다",
      请选择已授权连接: "허용된 연결을 선택하세요",
      "请确认网关服务已启动。": "게이트웨이 서비스가 실행 중인지 확인하세요.",
      连接协议: "연결 프로토콜",
    },
  };
  Object.assign(dictionaries["zh-TW"], { 选择计算机并连接: "選擇電腦並連線" });
  Object.assign(dictionaries.en, {
    "主管理员":"Primary administrator","普通用户":"Standard user","已冻结":"Suspended","冻结":"Suspend","编辑用户":"Edit user","连接授权 · {name}":"Connection access · {name}",
    选择计算机并连接: "Select a computer and connect",
  });
  Object.assign(dictionaries.ja, {
    选择计算机并连接: "コンピューターを選択して接続",
  });
  Object.assign(dictionaries.ko, {
    选择计算机并连接: "컴퓨터를 선택하고 연결하세요",
  });
  Object.assign(dictionaries["zh-TW"], { "暂无最近活动。": "暫無最近活動。" });
  Object.assign(dictionaries.en, { "暂无最近活动。": "No recent activity." });
  Object.assign(dictionaries.ja, {
    "暂无最近活动。": "最近のアクティビティはありません。",
  });
  Object.assign(dictionaries.ko, { "暂无最近活动。": "최근 활동이 없습니다." });
  Object.assign(dictionaries.en, {
    连接设置: "Connection settings",
    "这些选项会应用到下一次新建的远程会话。":
      "These options apply to the next remote session.",
    界面语言: "Interface language",
    默认跟随当前系统语言: "Uses the current system language by default",
    显示与画面: "Display and video",
    "远程 Windows 桌面的实际尺寸": "Actual size of the remote Windows desktop",
    画面质量: "Video quality",
    "调整 H.264 视频码率": "Adjust the H.264 video bitrate",
    视频编码器: "Video encoder",
    硬件不可用时会自动回退到软件编码:
      "Falls back to software encoding when hardware is unavailable",
    本地资源: "Local resources",
    播放远程声音: "Play remote audio",
    打印机重定向: "Printer redirection",
    "通过 WSS 在本机播放 Windows 会话声音":
      "Play Windows session audio locally over WSS",
    "将网关打印队列提供给远程 Windows":
      "Expose the gateway print queue to remote Windows",
    "自动 · 当前设备": "Automatic · current device",
    自动选择: "Automatic",
    "硬件加速（实验）": "Hardware acceleration (experimental)",
    "流畅 · 2 Mbps": "Smooth · 2 Mbps",
    "均衡 · 4 Mbps": "Balanced · 4 Mbps",
    "高质量 · 8 Mbps": "High quality · 8 Mbps",
    "超高 · 12 Mbps": "Ultra · 12 Mbps",
  });
  Object.assign(dictionaries["zh-TW"], {
    连接设置: "連線設定",
    "这些选项会应用到下一次新建的远程会话。":
      "這些選項會套用到下一個遠端工作階段。",
    界面语言: "介面語言",
    默认跟随当前系统语言: "預設跟隨系統語言",
    显示与画面: "顯示與畫面",
    "远程 Windows 桌面的实际尺寸": "遠端 Windows 桌面的實際尺寸",
    画面质量: "畫面品質",
    "调整 H.264 视频码率": "調整 H.264 視訊位元率",
    视频编码器: "視訊編碼器",
    本地资源: "本機資源",
    播放远程声音: "播放遠端聲音",
    打印机重定向: "印表機重新導向",
    "自动 · 当前设备": "自動 · 目前裝置",
    自动选择: "自動選擇",
  });
  Object.assign(dictionaries.ja, {
    连接设置: "接続設定",
    "这些选项会应用到下一次新建的远程会话。":
      "これらの設定は次回のリモートセッションに適用されます。",
    界面语言: "表示言語",
    默认跟随当前系统语言: "システム言語に従います",
    显示与画面: "表示と映像",
    "远程 Windows 桌面的实际尺寸": "リモート Windows デスクトップの実サイズ",
    画面质量: "映像品質",
    "调整 H.264 视频码率": "H.264 ビットレートを調整",
    视频编码器: "映像エンコーダー",
    本地资源: "ローカルリソース",
    播放远程声音: "リモート音声を再生",
    打印机重定向: "プリンターリダイレクト",
    "自动 · 当前设备": "自動 · 現在のデバイス",
    自动选择: "自動選択",
  });
  Object.assign(dictionaries.ko, {
    连接设置: "연결 설정",
    "这些选项会应用到下一次新建的远程会话。":
      "이 옵션은 다음 원격 세션부터 적용됩니다.",
    界面语言: "인터페이스 언어",
    默认跟随当前系统语言: "현재 시스템 언어를 사용합니다",
    显示与画面: "디스플레이 및 비디오",
    "远程 Windows 桌面的实际尺寸": "원격 Windows 데스크톱의 실제 크기",
    画面质量: "화질",
    "调整 H.264 视频码率": "H.264 비트레이트 조정",
    视频编码器: "비디오 인코더",
    本地资源: "로컬 리소스",
    播放远程声音: "원격 오디오 재생",
    打印机重定向: "프린터 리디렉션",
    "自动 · 当前设备": "자동 · 현재 장치",
    自动选择: "자동 선택",
  });
  Object.assign(dictionaries["zh-TW"], {
    "RemoteLink · 设置": "RemoteLink · 設定",
    设置: "設定",
    连接设置: "連線設定",
    "这些选项会应用到下一次新建的远程会话。":
      "這些選項會套用到下一個新建的遠端工作階段。",
    语言: "語言",
    界面语言: "介面語言",
    默认跟随当前系统语言: "預設跟隨目前的系統語言",
    跟随系统: "跟隨系統",
    简体中文: "簡體中文",
    显示与画面: "顯示與畫面",
    显示分辨率: "顯示解析度",
    "远程 Windows 桌面的实际尺寸": "遠端 Windows 桌面的實際尺寸",
    "自动 · 当前设备": "自動 · 目前裝置",
    画面质量: "畫面品質",
    "调整 H.264 视频码率": "調整 H.264 視訊位元率",
    "流畅 · 2 Mbps": "流暢 · 2 Mbps",
    "均衡 · 4 Mbps": "均衡 · 4 Mbps",
    "高质量 · 8 Mbps": "高品質 · 8 Mbps",
    "超高 · 12 Mbps": "超高 · 12 Mbps",
    视频编码器: "視訊編碼器",
    硬件不可用时会自动回退到软件编码: "硬體無法使用時會自動切換至軟體編碼",
    自动选择: "自動選擇",
    "软件 · OpenH264": "軟體 · OpenH264",
    "硬件加速（实验）": "硬體加速（實驗）",
    本地资源: "本機資源",
    播放远程声音: "播放遠端聲音",
    "通过 WSS 在本机播放 Windows 会话声音":
      "透過 WSS 在本機播放 Windows 工作階段的聲音",
    打印机重定向: "印表機重新導向",
    "将网关打印队列提供给远程 Windows": "將閘道列印佇列提供給遠端 Windows",
    "浏览器首次播放声音时可能需要点击一次远程画面。打印任务将由网关的 PDF 打印队列接收。":
      "瀏覽器首次播放聲音時可能需要點選一次遠端畫面。列印工作將由閘道的 PDF 列印佇列接收。",
    设置已保存: "設定已儲存",
    保存设置: "儲存設定",
    返回: "返回",
    返回连接页面: "返回連線頁面",
    状态: "狀態",
    应用导航: "應用程式導覽",
  });
  Object.assign(dictionaries.en, {
    "RemoteLink · 设置": "RemoteLink · Settings",
    设置: "Settings",
    连接设置: "Connection settings",
    "这些选项会应用到下一次新建的远程会话。":
      "These options apply to the next remote session.",
    语言: "Language",
    界面语言: "Interface language",
    默认跟随当前系统语言: "Uses the current system language by default",
    跟随系统: "Follow system",
    简体中文: "Simplified Chinese",
    显示与画面: "Display and video",
    显示分辨率: "Display resolution",
    "远程 Windows 桌面的实际尺寸": "Actual size of the remote Windows desktop",
    "自动 · 当前设备": "Automatic · current device",
    画面质量: "Video quality",
    "调整 H.264 视频码率": "Adjust the H.264 video bitrate",
    "流畅 · 2 Mbps": "Smooth · 2 Mbps",
    "均衡 · 4 Mbps": "Balanced · 4 Mbps",
    "高质量 · 8 Mbps": "High quality · 8 Mbps",
    "超高 · 12 Mbps": "Ultra · 12 Mbps",
    视频编码器: "Video encoder",
    硬件不可用时会自动回退到软件编码:
      "Falls back to software encoding when hardware is unavailable",
    自动选择: "Automatic",
    "软件 · OpenH264": "Software · OpenH264",
    "硬件加速（实验）": "Hardware acceleration (experimental)",
    本地资源: "Local resources",
    播放远程声音: "Play remote audio",
    "通过 WSS 在本机播放 Windows 会话声音":
      "Play Windows session audio locally over WSS",
    打印机重定向: "Printer redirection",
    "将网关打印队列提供给远程 Windows":
      "Expose the gateway print queue to remote Windows",
    "浏览器首次播放声音时可能需要点击一次远程画面。打印任务将由网关的 PDF 打印队列接收。":
      "Click the remote desktop once if the browser blocks initial audio. Print jobs are received by the gateway PDF queue.",
    设置已保存: "Settings saved",
    保存设置: "Save settings",
    返回: "Back",
    返回连接页面: "Back to connection page",
    状态: "Status",
    应用导航: "App navigation",
  });
  Object.assign(dictionaries.ja, {
    "RemoteLink · 设置": "RemoteLink · 設定",
    设置: "設定",
    连接设置: "接続設定",
    "这些选项会应用到下一次新建的远程会话。":
      "これらの設定は次回のリモートセッションに適用されます。",
    语言: "言語",
    界面语言: "表示言語",
    默认跟随当前系统语言: "既定では現在のシステム言語に従います",
    跟随系统: "システムに従う",
    简体中文: "簡体字中国語",
    显示与画面: "表示と映像",
    显示分辨率: "画面解像度",
    "远程 Windows 桌面的实际尺寸": "リモート Windows デスクトップの実サイズ",
    "自动 · 当前设备": "自動 · 現在のデバイス",
    画面质量: "映像品質",
    "调整 H.264 视频码率": "H.264 映像ビットレートを調整",
    "流畅 · 2 Mbps": "スムーズ · 2 Mbps",
    "均衡 · 4 Mbps": "標準 · 4 Mbps",
    "高质量 · 8 Mbps": "高品質 · 8 Mbps",
    "超高 · 12 Mbps": "最高 · 12 Mbps",
    视频编码器: "映像エンコーダー",
    硬件不可用时会自动回退到软件编码:
      "ハードウェアが利用できない場合はソフトウェアエンコードに切り替えます",
    自动选择: "自動選択",
    "软件 · OpenH264": "ソフトウェア · OpenH264",
    "硬件加速（实验）": "ハードウェアアクセラレーション（試験）",
    本地资源: "ローカルリソース",
    播放远程声音: "リモート音声を再生",
    "通过 WSS 在本机播放 Windows 会话声音":
      "WSS 経由で Windows セッションの音声をこの端末で再生します",
    打印机重定向: "プリンターリダイレクト",
    "将网关打印队列提供给远程 Windows":
      "ゲートウェイの印刷キューをリモート Windows に提供します",
    "浏览器首次播放声音时可能需要点击一次远程画面。打印任务将由网关的 PDF 打印队列接收。":
      "初回の音声再生時はリモート画面のクリックが必要な場合があります。印刷ジョブはゲートウェイの PDF 印刷キューが受信します。",
    设置已保存: "設定を保存しました",
    保存设置: "設定を保存",
    返回: "戻る",
    返回连接页面: "接続ページに戻る",
    状态: "状態",
    应用导航: "アプリナビゲーション",
  });
  Object.assign(dictionaries.ko, {
    "RemoteLink · 设置": "RemoteLink · 설정",
    设置: "설정",
    连接设置: "연결 설정",
    "这些选项会应用到下一次新建的远程会话。":
      "이 옵션은 다음 원격 세션부터 적용됩니다.",
    语言: "언어",
    界面语言: "인터페이스 언어",
    默认跟随当前系统语言: "기본적으로 현재 시스템 언어를 사용합니다",
    跟随系统: "시스템 설정 따르기",
    简体中文: "중국어 간체",
    显示与画面: "디스플레이 및 비디오",
    显示分辨率: "화면 해상도",
    "远程 Windows 桌面的实际尺寸": "원격 Windows 데스크톱의 실제 크기",
    "自动 · 当前设备": "자동 · 현재 장치",
    画面质量: "화질",
    "调整 H.264 视频码率": "H.264 비디오 비트레이트 조정",
    "流畅 · 2 Mbps": "부드럽게 · 2 Mbps",
    "均衡 · 4 Mbps": "균형 · 4 Mbps",
    "高质量 · 8 Mbps": "고화질 · 8 Mbps",
    "超高 · 12 Mbps": "최고 화질 · 12 Mbps",
    视频编码器: "비디오 인코더",
    硬件不可用时会自动回退到软件编码:
      "하드웨어를 사용할 수 없으면 소프트웨어 인코딩으로 전환됩니다",
    自动选择: "자동 선택",
    "软件 · OpenH264": "소프트웨어 · OpenH264",
    "硬件加速（实验）": "하드웨어 가속(실험적)",
    本地资源: "로컬 리소스",
    播放远程声音: "원격 오디오 재생",
    "通过 WSS 在本机播放 Windows 会话声音":
      "WSS를 통해 Windows 세션 오디오를 이 장치에서 재생합니다",
    打印机重定向: "프린터 리디렉션",
    "将网关打印队列提供给远程 Windows":
      "게이트웨이 인쇄 대기열을 원격 Windows에 제공합니다",
    "浏览器首次播放声音时可能需要点击一次远程画面。打印任务将由网关的 PDF 打印队列接收。":
      "브라우저에서 처음 오디오를 재생할 때 원격 화면을 한 번 클릭해야 할 수 있습니다. 인쇄 작업은 게이트웨이 PDF 인쇄 대기열에서 수신합니다.",
    设置已保存: "설정이 저장되었습니다",
    保存设置: "설정 저장",
    返回: "뒤로",
    返回连接页面: "연결 페이지로 돌아가기",
    状态: "상태",
    应用导航: "앱 탐색",
  });
  const sharedUi = {
    "zh-TW": {
      管理: "管理設定",
      管理导航: "管理導覽",
      管理页面: "管理頁面",
      连接管理: "連線管理",
      添加连接: "新增連線",
      编辑: "編輯",
      删除: "刪除",
      测试连接: "測試連線",
      保存: "儲存",
      名称: "名稱",
      主机: "主機",
      端口: "連接埠",
      认证方式: "驗證方式",
      认证类型: "驗證類型",
      用户名和密码: "使用者名稱和密碼",
      仅密码: "僅密碼",
      "凭据已配置（不回显）": "憑據已設定（不顯示內容）",
      未配置凭据: "未設定憑據",
      未配置密码: "未設定密碼",
      未配置用户名: "未設定使用者名稱",
      清除凭据: "清除憑據",
      指纹已信任: "指紋已信任",
      指纹待确认: "指紋待確認",
      确认并信任指纹: "確認並信任指紋",
      "已配置密码；留空将保留现有密码。": "已設定密碼；留空將保留現有密碼。",
      "已托管 CA 证书；不选择新文件将保留现有证书。":
        "已託管 CA 憑證；不選擇新檔案將保留現有憑證。",
      "VNC 连接失败，正在重试…": "VNC 連線失敗，正在重試…",
      "连接中断，正在重新连接…": "連線中斷，正在重新連線…",
      "将在 {seconds} 秒后自动重试。": "將在 {seconds} 秒後自動重試。",
      私钥: "私鑰",
      "私钥口令（可选）": "私鑰密碼（選填）",
      密码登录: "密碼登入",
      私钥登录: "私鑰登入",
      我的连接: "我的連線",
      "暂无活动会话。": "暫無使用中工作階段。",
      "暂无最近活动。": "暫無最近活動。",
      "尚未添加连接。": "尚未新增連線。",
      用户: "使用者",
      添加用户: "新增使用者",
      编辑用户: "編輯使用者",
      账号: "帳號",
      管理员: "管理員",
      冻结: "凍結",
      解冻: "解除凍結",
      保存授权: "儲存授權",
      连接授权: "連線授權",
      返回连接页面: "返回連線頁面",
      复制: "複製",
      粘贴: "貼上",
      剪贴板: "剪貼簿",
      只读模式: "唯讀模式",
      "只读：关": "唯讀：關",
      断开连接: "中斷連線",
      收起工具栏: "收合工具列",
      展开工具栏: "展開工具列",
      收起: "收合",
      展开: "展開",
      重新连接: "重新連線",
      返回连接列表: "返回連線清單",
      发送剪贴板文本: "傳送剪貼簿文字",
      发送: "傳送",
      选择计算机并连接: "選擇電腦並連線",
    },
    en: {
      管理: "Manage",
      管理导航: "Management navigation",
      管理页面: "Management pages",
      连接管理: "Connections",
      添加连接: "Add connection",
      编辑: "Edit",
      删除: "Delete",
      测试连接: "Test connection",
      保存: "Save",
      名称: "Name",
      主机: "Host",
      端口: "Port",
      认证方式: "Authentication",
      认证类型: "Authentication type",
      用户名和密码: "Username and password",
      仅密码: "Password only",
      "凭据已配置（不回显）": "Credentials configured (not displayed)",
      未配置凭据: "No credentials configured",
      未配置密码: "No password configured",
      未配置用户名: "No username configured",
      清除凭据: "Clear credentials",
      指纹已信任: "Fingerprint trusted",
      指纹待确认: "Fingerprint awaiting confirmation",
      确认并信任指纹: "Confirm and trust fingerprint",
      "已配置密码；留空将保留现有密码。":
        "A password is configured; leave blank to keep it.",
      "已托管 CA 证书；不选择新文件将保留现有证书。":
        "A CA certificate is stored; choose no file to keep it.",
      "VNC 连接失败，正在重试…": "VNC connection failed, retrying…",
      "连接中断，正在重新连接…": "Connection interrupted, reconnecting…",
      "将在 {seconds} 秒后自动重试。":
        "Retrying automatically in {seconds} seconds.",
      私钥: "Private key",
      "私钥口令（可选）": "Key passphrase (optional)",
      密码登录: "Password",
      私钥登录: "Private key",
      我的连接: "My connections",
      "暂无活动会话。": "No active sessions.",
      "暂无最近活动。": "No recent activity.",
      "尚未添加连接。": "No connections added.",
      用户: "Users",
      添加用户: "Add user",
      编辑用户: "Edit user",
      账号: "Username",
      管理员: "Administrator",
      冻结: "Suspend",
      解冻: "Reactivate",
      保存授权: "Save access",
      连接授权: "Connection access",
      返回连接页面: "Back to connections",
      复制: "Copy",
      粘贴: "Paste",
      剪贴板: "Clipboard",
      只读模式: "View-only mode",
      "只读：关": "View only: off",
      断开连接: "Disconnect",
      收起工具栏: "Collapse toolbar",
      展开工具栏: "Expand toolbar",
      收起: "Collapse",
      展开: "Expand",
      重新连接: "Reconnect",
      返回连接列表: "Back to connections",
      发送剪贴板文本: "Send clipboard text",
      发送: "Send",
      选择计算机并连接: "Select a computer and connect",
    },
    ja: {
      管理: "管理",
      管理导航: "管理ナビゲーション",
      管理页面: "管理ページ",
      连接管理: "接続管理",
      添加连接: "接続を追加",
      编辑: "編集",
      删除: "削除",
      测试连接: "接続をテスト",
      保存: "保存",
      名称: "名前",
      主机: "ホスト",
      端口: "ポート",
      认证方式: "認証方式",
      认证类型: "認証タイプ",
      用户名和密码: "ユーザー名とパスワード",
      仅密码: "パスワードのみ",
      "凭据已配置（不回显）": "認証情報は設定済み（内容は非表示）",
      未配置凭据: "認証情報は未設定",
      未配置密码: "パスワードは未設定",
      未配置用户名: "ユーザー名は未設定",
      清除凭据: "認証情報を消去",
      指纹已信任: "フィンガープリントは信頼済み",
      指纹待确认: "フィンガープリントの確認待ち",
      确认并信任指纹: "確認してフィンガープリントを信頼",
      "已配置密码；留空将保留现有密码。":
        "パスワードは設定済みです。空欄のままにすると保持されます。",
      "已托管 CA 证书；不选择新文件将保留现有证书。":
        "CA 証明書は保存済みです。新しいファイルを選択しなければ保持されます。",
      "VNC 连接失败，正在重试…": "VNC 接続に失敗しました。再試行中…",
      "连接中断，正在重新连接…": "接続が中断されました。再接続中…",
      "将在 {seconds} 秒后自动重试。": "{seconds} 秒後に自動的に再試行します。",
      私钥: "秘密鍵",
      "私钥口令（可选）": "秘密鍵パスフレーズ（任意）",
      密码登录: "パスワード",
      私钥登录: "秘密鍵",
      我的连接: "自分の接続",
      "暂无活动会话。": "アクティブセッションはありません。",
      "暂无最近活动。": "最近のアクティビティはありません。",
      "尚未添加连接。": "接続はまだ追加されていません。",
      用户: "ユーザー",
      添加用户: "ユーザーを追加",
      编辑用户: "ユーザーを編集",
      账号: "アカウント",
      管理员: "管理者",
      冻结: "停止",
      解冻: "再開",
      保存授权: "アクセス権を保存",
      连接授权: "接続アクセス権",
      返回连接页面: "接続ページに戻る",
      复制: "コピー",
      粘贴: "貼り付け",
      剪贴板: "クリップボード",
      只读模式: "表示専用モード",
      "只读：关": "表示専用：オフ",
      断开连接: "切断",
      收起工具栏: "ツールバーを折りたたむ",
      展开工具栏: "ツールバーを展開",
      收起: "折りたたむ",
      展开: "展開",
      重新连接: "再接続",
      返回连接列表: "接続一覧に戻る",
      发送剪贴板文本: "クリップボードのテキストを送信",
      发送: "送信",
      选择计算机并连接: "コンピューターを選択して接続",
    },
    ko: {
      管理: "관리",
      管理导航: "관리 탐색",
      管理页面: "관리 페이지",
      连接管理: "연결 관리",
      添加连接: "연결 추가",
      编辑: "편집",
      删除: "삭제",
      测试连接: "연결 테스트",
      保存: "저장",
      名称: "이름",
      主机: "호스트",
      端口: "포트",
      认证方式: "인증 방식",
      认证类型: "인증 유형",
      用户名和密码: "사용자 이름 및 비밀번호",
      仅密码: "비밀번호만",
      "凭据已配置（不回显）": "자격 증명 설정됨(내용 숨김)",
      未配置凭据: "자격 증명 미설정",
      未配置密码: "비밀번호 미설정",
      未配置用户名: "사용자 이름 미설정",
      清除凭据: "자격 증명 삭제",
      指纹已信任: "지문 신뢰됨",
      指纹待确认: "지문 확인 대기 중",
      确认并信任指纹: "지문 확인 및 신뢰",
      "已配置密码；留空将保留现有密码。":
        "비밀번호가 설정되어 있습니다. 비워 두면 기존 비밀번호가 유지됩니다.",
      "已托管 CA 证书；不选择新文件将保留现有证书。":
        "CA 인증서가 저장되어 있습니다. 새 파일을 선택하지 않으면 기존 인증서가 유지됩니다.",
      "VNC 连接失败，正在重试…": "VNC 연결에 실패했습니다. 재시도 중…",
      "连接中断，正在重新连接…": "연결이 중단되었습니다. 다시 연결 중…",
      "将在 {seconds} 秒后自动重试。":
        "{seconds}초 후 자동으로 다시 시도합니다.",
      私钥: "개인 키",
      "私钥口令（可选）": "키 암호(선택 사항)",
      密码登录: "비밀번호",
      私钥登录: "개인 키",
      我的连接: "내 연결",
      "暂无活动会话。": "활성 세션이 없습니다.",
      "暂无最近活动。": "최근 활동이 없습니다.",
      "尚未添加连接。": "추가된 연결이 없습니다.",
      用户: "사용자",
      添加用户: "사용자 추가",
      编辑用户: "사용자 편집",
      账号: "계정",
      管理员: "관리자",
      冻结: "정지",
      解冻: "재활성화",
      保存授权: "접근 권한 저장",
      连接授权: "연결 접근 권한",
      返回连接页面: "연결 페이지로 돌아가기",
      复制: "복사",
      粘贴: "붙여넣기",
      剪贴板: "클립보드",
      只读模式: "보기 전용 모드",
      "只读：关": "보기 전용: 끔",
      断开连接: "연결 끊기",
      收起工具栏: "도구 모음 접기",
      展开工具栏: "도구 모음 펼치기",
      收起: "접기",
      展开: "펼치기",
      重新连接: "다시 연결",
      返回连接列表: "연결 목록으로 돌아가기",
      发送剪贴板文本: "클립보드 텍스트 보내기",
      发送: "보내기",
      选择计算机并连接: "컴퓨터를 선택하고 연결하세요",
    },
  };
  for (const [locale, entries] of Object.entries(sharedUi))
    Object.assign(dictionaries[locale], entries);
  Object.assign(dictionaries["zh-TW"], {
    "RemoteLink · 用户管理": "RemoteLink · 使用者管理",
    "RemoteLink · VNC 会话": "RemoteLink · VNC 工作階段",
    "RemoteLink · SSH 控制台": "RemoteLink · SSH 終端機",
    "RemoteLink · Telnet 控制台": "RemoteLink · Telnet 終端機",
    "VNC 连接": "VNC 連線",
    "SSH 连接": "SSH 連線",
    "Telnet 连接": "Telnet 連線",
    "请选择 Telnet 设备": "請選擇 Telnet 裝置",
    "添加 Telnet 连接": "新增 Telnet 連線",
    "编辑 Telnet 连接": "編輯 Telnet 連線",
    "正在验证连接…": "正在驗證連線…",
    "连接成功": "連線成功",
    "交互式登录": "互動式登入",
    用户账户: "使用者帳戶",
    当前账户: "目前帳戶",
    连接名称: "連線名稱",
    关闭: "關閉",
    访问模式: "存取模式",
    允许控制: "允許控制",
    用户授权: "使用者授權",
    新密码: "新密碼",
    正在连接: "正在連線",
    "正在连接…": "正在連線…",
    远程会话工具栏: "遠端工作階段工具列",
    正在建立安全连接: "正在建立安全連線",
    "正在申请一次性连接票据…": "正在申請一次性連線票據…",
    管理员登录: "管理員登入",
    "使用管理员账号进入控制室。": "使用管理員帳戶進入管理頁面。",
    等待数据: "等待資料",
    "正在读取连接…": "正在讀取連線…",
    "正在读取主机状态…": "正在讀取主機狀態…",
    "正在读取用户…": "正在讀取使用者…",
    家目录: "家目錄", 上一级: "上一層", 刷新: "重新整理", 上传: "上傳", 下载: "下載",
    名称: "名稱", 大小: "大小", 修改时间: "修改時間", 操作: "操作", 删除: "刪除",
    "正在读取文件…": "正在讀取檔案…", 此目录为空: "此目錄為空",
    "正在下载…": "正在下載…", "正在上传…": "正在上傳…",
  });
  Object.assign(dictionaries.en, {
    "RemoteLink · 用户管理": "RemoteLink · User management",
    "RemoteLink · VNC 会话": "RemoteLink · VNC session",
    "RemoteLink · SSH 控制台": "RemoteLink · SSH terminal",
    "RemoteLink · Telnet 控制台": "RemoteLink · Telnet terminal",
    "VNC 连接": "VNC connection",
    "SSH 连接": "SSH connection",
    "Telnet 连接": "Telnet connection",
    "请选择 Telnet 设备": "Select a Telnet device",
    "添加 Telnet 连接": "Add Telnet connection",
    "编辑 Telnet 连接": "Edit Telnet connection",
    "正在验证连接…": "Testing connection…",
    "连接成功": "Connection successful",
    "交互式登录": "Interactive sign-in",
    用户账户: "User account",
    当前账户: "Current account",
    连接名称: "Connection name",
    关闭: "Close",
    访问模式: "Access mode",
    允许控制: "Allow control",
    用户授权: "User access",
    新密码: "New password",
    正在连接: "Connecting",
    "正在连接…": "Connecting…",
    远程会话工具栏: "Remote session toolbar",
    正在建立安全连接: "Establishing a secure connection",
    "正在申请一次性连接票据…": "Requesting a one-time connection ticket…",
    管理员登录: "Administrator sign in",
    "使用管理员账号进入控制室。": "Sign in with an administrator account.",
    等待数据: "Waiting for data",
    "正在读取连接…": "Loading connections…",
    "正在读取主机状态…": "Loading host status…",
    "正在读取用户…": "Loading users…",
    家目录: "Home", 上一级: "Up", 刷新: "Refresh", 上传: "Upload", 下载: "Download",
    名称: "Name", 大小: "Size", 修改时间: "Modified", 操作: "Actions", 删除: "Delete",
    "正在读取文件…": "Loading files…", 此目录为空: "This folder is empty",
    "正在下载…": "Downloading…", "正在上传…": "Uploading…",
  });
  Object.assign(dictionaries.ja, {
    "RemoteLink · 用户管理": "RemoteLink · ユーザー管理",
    "RemoteLink · VNC 会话": "RemoteLink · VNC セッション",
    "RemoteLink · SSH 控制台": "RemoteLink · SSH ターミナル",
    "RemoteLink · Telnet 控制台": "RemoteLink · Telnet ターミナル",
    "VNC 连接": "VNC 接続",
    "SSH 连接": "SSH 接続",
    "Telnet 连接": "Telnet 接続",
    "请选择 Telnet 设备": "Telnet デバイスを選択",
    "添加 Telnet 连接": "Telnet 接続を追加",
    "编辑 Telnet 连接": "Telnet 接続を編集",
    "正在验证连接…": "接続を確認中…",
    "连接成功": "接続成功",
    "交互式登录": "対話型ログイン",
    用户账户: "ユーザーアカウント",
    当前账户: "現在のアカウント",
    连接名称: "接続名",
    关闭: "閉じる",
    访问模式: "アクセスモード",
    允许控制: "操作を許可",
    用户授权: "ユーザーアクセス",
    新密码: "新しいパスワード",
    正在连接: "接続中",
    "正在连接…": "接続中…",
    远程会话工具栏: "リモートセッションツールバー",
    正在建立安全连接: "安全な接続を確立中",
    "正在申请一次性连接票据…": "一時接続チケットを取得中…",
    管理员登录: "管理者ログイン",
    "使用管理员账号进入控制室。": "管理者アカウントでログインします。",
    等待数据: "データを待機中",
    "正在读取连接…": "接続を読み込み中…",
    "正在读取主机状态…": "ホスト状態を読み込み中…",
    "正在读取用户…": "ユーザーを読み込み中…",
    家目录: "ホーム", 上一级: "上へ", 刷新: "更新", 上传: "アップロード", 下载: "ダウンロード",
    名称: "名前", 大小: "サイズ", 修改时间: "更新日時", 操作: "操作", 删除: "削除",
    "正在读取文件…": "ファイルを読み込み中…", 此目录为空: "このフォルダーは空です",
    "正在下载…": "ダウンロード中…", "正在上传…": "アップロード中…",
  });
  Object.assign(dictionaries.ko, {
    "RemoteLink · 用户管理": "RemoteLink · 사용자 관리",
    "RemoteLink · VNC 会话": "RemoteLink · VNC 세션",
    "RemoteLink · SSH 控制台": "RemoteLink · SSH 터미널",
    "RemoteLink · Telnet 控制台": "RemoteLink · Telnet 터미널",
    "VNC 连接": "VNC 연결",
    "SSH 连接": "SSH 연결",
    "Telnet 连接": "Telnet 연결",
    "请选择 Telnet 设备": "Telnet 장치를 선택하세요",
    "添加 Telnet 连接": "Telnet 연결 추가",
    "编辑 Telnet 连接": "Telnet 연결 편집",
    "正在验证连接…": "연결 확인 중…",
    "连接成功": "연결 성공",
    "交互式登录": "대화형 로그인",
    用户账户: "사용자 계정",
    当前账户: "현재 계정",
    连接名称: "연결 이름",
    关闭: "닫기",
    访问模式: "접근 모드",
    允许控制: "제어 허용",
    用户授权: "사용자 접근 권한",
    新密码: "새 비밀번호",
    正在连接: "연결 중",
    "正在连接…": "연결 중…",
    远程会话工具栏: "원격 세션 도구 모음",
    正在建立安全连接: "보안 연결 설정 중",
    "正在申请一次性连接票据…": "일회용 연결 티켓 요청 중…",
    管理员登录: "관리자 로그인",
    "使用管理员账号进入控制室。": "관리자 계정으로 로그인하세요.",
    等待数据: "데이터 대기 중",
    "正在读取连接…": "연결 불러오는 중…",
    "正在读取主机状态…": "호스트 상태 불러오는 중…",
    "正在读取用户…": "사용자 불러오는 중…",
    家目录: "홈", 上一级: "상위", 刷新: "새로 고침", 上传: "업로드", 下载: "다운로드",
    名称: "이름", 大小: "크기", 修改时间: "수정한 날짜", 操作: "작업", 删除: "삭제",
    "正在读取文件…": "파일 불러오는 중…", 此目录为空: "이 폴더는 비어 있습니다",
    "正在下载…": "다운로드 중…", "正在上传…": "업로드 중…",
  });
  Object.assign(dictionaries.en, {
    "编辑连接":"Edit connection","保存修改":"Save changes","删除连接":"Delete connection","清除凭据":"Clear credentials","凭据已配置（不回显）。密码留空将保留当前密码。":"Credentials configured (not displayed). Leave the password blank to keep the current password.","凭据已配置（不回显）；留空将保留当前凭据。":"Credentials configured (not displayed). Leave blank to keep the current credentials.","已配置密码；留空将保留现有密码。":"Password configured. Leave blank to keep the current password.","已托管 CA 证书；不选择新文件将保留现有证书。":"CA certificate configured. Leave the file empty to keep the current certificate.","请先填写有效的主机和端口。":"Enter a valid host and port first.","连接和身份验证成功。":"Connection and authentication succeeded.","请检查密码或 TLS 配置。":"Check the password or TLS configuration.","保存失败：":"Save failed:","无法读取连接：":"Unable to load connections:",
    "会话创建":"Session created","状态变化":"Status changed","连接拒绝":"Connection rejected","管理操作":"Administrative action","远程会话已创建":"Remote session created","远程会话已结束":"Remote session ended","客户端断开或网络中断":"Client disconnected or network interrupted","已连接":"Connected","空闲":"Idle","可连接":"Available","不可连接":"Unavailable","未配置用户名":"Username not configured","未配置密码":"Password not configured","用户：":"User:","已更新连接 {name}":"Updated connection {name}","已添加连接 {name}":"Added connection {name}",
    "确定清除“{name}”保存的 RDP 密码？清除后需要重新配置才能连接。":"Clear the saved RDP password for “{name}”? You must configure it again before connecting.","确定删除“{name}”吗？该操作会同时撤销所有用户对此连接的授权。":"Delete “{name}”? This also revokes every user's access to this connection.","清除“{name}”保存的 VNC 凭据？":"Clear the saved VNC credentials for “{name}”?","重置“{name}”的主机指纹信任？":"Reset trusted host fingerprint for “{name}”?","请填写此字段。":"Please fill out this field.",
    "正在重试":"Retrying","已停止":"Stopped","占用":"In use","帧":"frames","断开会话":"Disconnect session","会话结束":"Session ended","请先断开当前会话":"Disconnect the current session first","已授权：":"Authorized:","无":"None","访问令牌已失效，请重新输入":"The access token has expired. Enter it again.","重试":"Retry","不可用":"Unavailable","断开远程会话":"Disconnect remote session","正在断开":"Disconnecting","断开失败：":"Disconnect failed:","测试":"Test","测试中…":"Testing…","会话已结束":"Session ended",
    "可控制":"Controllable","控制":"Control","正在验证 VNC 协议和身份信息…":"Validating VNC protocol and credentials…","验证失败：":"Validation failed:","测试失败：":"Test failed:","开":"On","关":"Off","VNC 身份验证失败":"VNC authentication failed","重置信任":"Reset trust","断开":"Disconnect","会话已失效":"Session expired","授权":"Authorization","打印说明":"Printing information","远程打印":"Remote printing","远程桌面":"Remote desktop","重连":"Reconnect","打开":"Open","文件夹 · 点击进入":"Folder · click to open","不支持的打印格式":"Unsupported print format","打印失败：guacd 未生成 PDF 数据":"Printing failed: guacd produced no PDF data","预览":"Preview","正在等待远程画面…":"Waiting for remote display…","播放中":"Playing","页面错误：":"Page error:",
    "无法连接 Telnet 目标":"Unable to connect to the Telnet target","无法连接 SSH 目标":"Unable to connect to the SSH target",
    "清除“{name}”保存的登录凭据？":"Clear the saved sign-in credentials for “{name}”?","删除“{name}”？":"Delete “{name}”?",
    "更新于 {time}":"Updated at {time}","自动 · 当前设备 ({width} × {height})":"Automatic · current device ({width} × {height})","音量 {percent}% · 点击静音":"Volume {percent}% · click to mute",
    "按名称排序":"Sort by name","按地址排序":"Sort by address","按状态排序":"Sort by status","最多保留 200 条":"Keep up to 200 entries",
    "用户将使用账号密码登录网关。":"Users sign in to the gateway with a username and password.","添加由管理员维护的 RDP 连接。":"Add an administrator-managed RDP connection.","基本信息":"Basic information","主机名或 IP":"Hostname or IP","RDP 后端":"RDP backend","FreeRDP（现代 Windows，推荐）":"FreeRDP (modern Windows, recommended)","Guacamole（旧版 Windows 兼容）":"Guacamole (legacy Windows compatibility)","保存密码":"Save password","确认操作":"Confirm action","确认":"Confirm","连接远程桌面":"Connect to remote desktop","搜索连接":"Search connections","连接排序":"Connection sorting",
    "视觉效果预设":"Visual effects preset","同时调整背景、动画和桌面效果":"Adjust backgrounds, animations, and desktop effects together","流畅":"Performance","平衡":"Balanced","清晰":"Quality","自定义":"Custom","桌面背景":"Desktop background","显示远程桌面壁纸":"Show remote desktop wallpaper","字体平滑":"Font smoothing","改善文字边缘显示":"Improve text edge rendering","完整窗口拖动":"Full window drag","拖动窗口时显示窗口内容":"Show window contents while dragging","菜单与窗口动画":"Menu and window animations","启用远程 Windows 动画效果":"Enable remote Windows animations","桌面组合与主题":"Desktop composition and themes","启用桌面组合视觉效果":"Enable desktop composition effects","FreeRDP 专属":"FreeRDP only","最大帧率":"Maximum frame rate","限制网关向浏览器发送画面的帧率":"Limit the frame rate sent from the gateway to the browser","FreeRDP 浏览器视频固定使用经过验证的 OpenH264 软件编码器。":"FreeRDP browser video always uses the verified OpenH264 software encoder.","Guacamole 专属":"Guacamole only","图像格式偏好":"Preferred image format","选择 Guacamole 优先使用的图像格式":"Select the image format Guacamole should prefer","WebP 优先":"Prefer WebP","PNG 优先":"Prefer PNG","JPEG 优先":"Prefer JPEG","显示 DPI":"Display DPI","调整远程界面和文字缩放":"Adjust remote UI and text scaling","窗口调整方式":"Window resize mode","浏览器尺寸改变时如何处理远程桌面":"How to handle the remote desktop when the browser size changes","动态调整远程分辨率":"Dynamically resize remote resolution","重新连接并调整":"Reconnect and resize","固定分辨率，仅缩放":"Fixed resolution, scale only","将 Gateway Files 映射到远程 Windows":"Map Gateway Files to remote Windows","允许本机与远程 Windows 交换文本":"Allow text exchange with remote Windows",
    "主题：系统":"Theme: system","信令断开，正在恢复…":"Signaling disconnected. Reconnecting…","选择远程主机":"Select a remote host","选择一台可用的 Windows 主机开始远程会话。":"Select an available Windows host to start a remote session.","粘贴文本":"Paste text","下载打印文件":"Download print file","远程 Ctrl+Alt+Delete":"Remote Ctrl+Alt+Delete","远程桌面：H.264 / WSS。点击画面后可使用键盘、鼠标和滚轮。":"Remote desktop: H.264 / WSS. Click the display to use the keyboard, mouse, and wheel.","等待视频帧…":"Waiting for video frames…","连接状态":"Connection status","浏览器接收端与网关实时指标":"Live browser receiver and gateway metrics","解码帧率":"Decode frame rate","接收码率":"Receive bitrate","网络往返":"Network round trip","视频":"Video","等待视频帧":"Waiting for video frames","分辨率":"Resolution","编解码器":"Codec","已解码帧":"Decoded frames","浏览器丢帧":"Browser dropped frames","网络":"Network","等待连接":"Waiting for connection","接收包":"Packets received","丢包":"Packet loss","抖动":"Jitter","传输协议":"Transport protocol","音频流":"Audio stream","未提供":"Not available","播放状态":"Playback status","无声音":"No audio","网关":"Gateway","服务":"Service","等待会话":"Waiting for session","捕获帧":"Captured frames","编码帧":"Encoded frames","管线丢帧":"Pipeline dropped frames","累计发送":"Total sent","RDPGFX Progressive · H.264 视频 · PCM 音频 · RDPDR 打印机":"RDPGFX Progressive · H.264 video · PCM audio · RDPDR printer","打印任务":"Print jobs","文件保留 24 小时，最多保留 100 个":"Files are retained for 24 hours, up to 100 files","全部删除":"Delete all","暂无打印文件":"No print files","删除所选":"Delete selected","上级":"Up","新建文件夹":"New folder","上传文件":"Upload file","暂无文件":"No files","打印完成":"Print complete","PDF 已生成，可在打印任务中下载。":"The PDF is ready and can be downloaded from Print jobs.","粘贴到远程 Windows":"Paste into remote Windows","文本（最多 4096 个字符）":"Text (up to 4096 characters)","请输入":"Enter text","确定":"OK","文件已存在":"File already exists","保留两者":"Keep both","覆盖":"Overwrite","当前系统主题，点击切换":"Current system theme; click to switch","进入全屏":"Enter full screen","静音":"Mute","打开远程安全界面":"Open remote security screen","关闭状态信息":"Close status information","关闭打印任务":"Close print jobs","关闭文件管理":"Close file manager",
    "尚未分配 VNC 设备":"No VNC devices assigned","添加 VNC 连接":"Add VNC connection","CA 证书":"CA certificate","只读":"View only","返回 VNC 连接":"Back to VNC connections","请选择 SSH 设备":"Select an SSH device","添加 SSH 连接":"Add SSH connection","SSH 私钥":"SSH private key","返回 SSH 连接":"Back to SSH connections","已断开":"Disconnected","连接已断开":"Connection closed","[连接已断开]":"[Connection closed]","密码（可选）":"Password (optional)","返回 Telnet 连接":"Back to Telnet connections","管理账号并统一配置 RDP、VNC、SSH 和 Telnet 连接授权。":"Manage accounts and centrally configure access to RDP, VNC, SSH, and Telnet connections.","尚无用户。":"No users yet.","暂无 SSH 连接":"No SSH connections","暂无 Telnet 连接":"No Telnet connections",
    "连接类型":"Connection type","透明传输":"Transparent transport","密码（Raw TCP 不使用）":"Password (not used by Raw TCP)","静音 · 滚轮调节音量":"Mute · scroll to adjust volume",
    "无法连接终端目标":"Unable to connect to the terminal target","终端连接配置无效":"Invalid terminal connection configuration"
  });
  // Locales retain their native translations where available and fall back to
  // English for newly introduced copy, so no interface ever leaks source Chinese.
  for (const locale of ["zh-TW", "ja", "ko"])
    for (const [source, fallback] of Object.entries(dictionaries.en))
      if (!Object.prototype.hasOwnProperty.call(dictionaries[locale], source))
        dictionaries[locale][source] = fallback;
  const templates = [
    [/^将在 (\d+) 秒后自动重试。$/, "将在 {seconds} 秒后自动重试。", ["seconds"]],
    [/^在远程 Windows 中选择“RemoteLink\s+Printer”，完成后可在此预览、下载或删除。$/, "在远程 Windows 中选择“RemoteLink Printer”，完成后可在此预览、下载或删除。", []],
    [/^更新于 (.+)$/, "更新于 {time}", ["time"]],
    [/^自动 · 当前设备 \((\d+) × (\d+)\)$/, "自动 · 当前设备 ({width} × {height})", ["width", "height"]],
    [/^音量 (\d+)% · 点击静音$/, "音量 {percent}% · 点击静音", ["percent"]],
    [/^清除“(.+)”保存的登录凭据？$/, "清除“{name}”保存的登录凭据？", ["name"]],
    [/^删除“(.+)”？$/, "删除“{name}”？", ["name"]],
    [/^确定清除“(.+)”保存的 RDP 密码？清除后需要重新配置才能连接。$/, "确定清除“{name}”保存的 RDP 密码？清除后需要重新配置才能连接。", ["name"]],
    [/^确定删除“(.+)”吗？该操作会同时撤销所有用户对此连接的授权。$/, "确定删除“{name}”吗？该操作会同时撤销所有用户对此连接的授权。", ["name"]],
    [/^清除“(.+)”保存的 VNC 凭据？$/, "清除“{name}”保存的 VNC 凭据？", ["name"]],
    [/^重置“(.+)”的主机指纹信任？$/, "重置“{name}”的主机指纹信任？", ["name"]],
    [/^已更新连接 (.+)$/, "已更新连接 {name}", ["name"]],
    [/^已添加连接 (.+)$/, "已添加连接 {name}", ["name"]],
    [/^连接授权 · (.+)$/, "连接授权 · {name}", ["name"]],
  ];
  function translatedValue(value, locale = language) {
    const dict = dictionaries[locale] || {};
    if (dict[value]) return dict[value];
    for (const [pattern, key, names] of templates) {
      const match = value.match(pattern);
      if (!match || !dict[key]) continue;
      return names.reduce((result, name, index) =>
        result.replace(`{${name}}`, match[index + 1]), dict[key]);
    }
    let compound = value;
    for (const source of Object.keys(dict).sort((a, b) => b.length - a.length))
      if (/\p{Script=Han}/u.test(source) && compound.includes(source))
        compound = compound.replaceAll(source, dict[source]);
    return compound;
  }
  function hasTranslatedValue(value, locale) {
    if (Object.prototype.hasOwnProperty.call(dictionaries[locale] || {}, value)) return true;
    return templates.some(([pattern, key]) => pattern.test(value) &&
      Object.prototype.hasOwnProperty.call(dictionaries[locale] || {}, key));
  }
  function systemLanguage() {
    const raw = navigator.languages?.[0] || navigator.language || "zh-CN";
    if (
      raw.startsWith("zh-TW") ||
      raw.startsWith("zh-HK") ||
      raw.startsWith("zh-MO") ||
      raw.includes("Hant")
    )
      return "zh-TW";
    if (raw.startsWith("zh")) return "zh-CN";
    if (raw.startsWith("ja")) return "ja";
    if (raw.startsWith("ko")) return "ko";
    return "en";
  }
  const preference = localStorage.getItem("remotelink-language") || "system";
  const language =
    preference === "system"
      ? systemLanguage()
      : aliases[preference] || preference;
  document.documentElement.lang = language;
  function translationRoot(node) {
    if (!(node instanceof Node)) return null;
    const root =
      node.nodeType === Node.ELEMENT_NODE ||
      node.nodeType === Node.DOCUMENT_NODE ||
      node.nodeType === Node.DOCUMENT_FRAGMENT_NODE
        ? node
        : node.parentElement;
    if (!(root instanceof Node)) return null;
    if (root.nodeType === Node.DOCUMENT_NODE) return root === document ? root : null;
    return root.ownerDocument === document ? root : null;
  }
  function translate(root = document) {
    const target = translationRoot(root);
    if (!target) return;
    const dict = dictionaries[language] || {};
    let walker;
    try {
      walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
    } catch {
      // Some remote-display libraries briefly expose adopted nodes while
      // moving their rendering tree into the page. They cannot be traversed
      // by this document and contain no RemoteLink UI text to translate.
      return;
    }
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (node.parentElement?.closest("script,style")) continue;
      const raw = node.nodeValue,
        trimmed = raw.trim(),
        translated = translatedValue(trimmed);
      if (translated) node.nodeValue = raw.replace(trimmed, translated);
    }
    for (const element of target.querySelectorAll?.(
      "[title],[aria-label],[placeholder]",
    ) || []) {
      for (const attribute of ["title", "aria-label", "placeholder"]) {
        const value = element.getAttribute(attribute);
        if (value) element.setAttribute(attribute, translatedValue(value));
      }
    }
  }
  translate();
  const i18nObserverOptions = {
    attributes: true,
    attributeFilter: ["title", "aria-label", "placeholder"],
    characterData: true,
    childList: true,
    subtree: true,
  };
  const i18nObserver = new MutationObserver((records) => {
    i18nObserver.disconnect();
    try {
      for (const record of records) {
        if (record.type === "characterData" || record.type === "attributes")
          translate(record.target);
        for (const node of record.addedNodes) translate(node);
      }
    } finally {
      i18nObserver.observe(document.documentElement, i18nObserverOptions);
    }
  });
  i18nObserver.observe(document.documentElement, i18nObserverOptions);
  document.addEventListener("invalid", (event) => {
    const field = event.target;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) return;
    event.preventDefault();
    field.setAttribute("aria-invalid", "true");
    field.focus();
    let error = field.parentElement?.querySelector(":scope > .remotelink-field-error");
    if (!error) {
      error = document.createElement("div");
      error.className = "remotelink-field-error";
      error.setAttribute("role", "alert");
      error.style.cssText = "margin-top:6px;color:#f0a0a8;font-size:13px";
      field.insertAdjacentElement("afterend", error);
    }
    error.textContent = translatedValue("请填写此字段。");
  }, true);
  document.addEventListener("input", (event) => {
    const field = event.target;
    if (!(field instanceof Element)) return;
    field.removeAttribute("aria-invalid");
    field.parentElement?.querySelector(":scope > .remotelink-field-error")?.remove();
  }, true);
  function openDialog(message, options = {}) {
    return new Promise((resolve) => {
      const dialog = document.createElement("dialog");
      dialog.className = "remotelink-dialog";
      dialog.innerHTML = `<form method="dialog"><header></header><p></p><input hidden><footer><button value="cancel" class="secondary"></button><button value="confirm"></button></footer></form>`;
      const style = document.createElement("style");
      style.textContent = `.remotelink-dialog{width:min(440px,calc(100vw - 32px));padding:0;border:1px solid #4a4a4a;border-radius:8px;color:#f5f5f5;background:#242424;box-shadow:0 24px 64px #0009}.remotelink-dialog::backdrop{background:#0009}.remotelink-dialog form{display:block!important;padding:24px!important}.remotelink-dialog header{display:block!important;font-size:20px;font-weight:600}.remotelink-dialog p{display:block!important;margin:16px 0 24px!important;line-height:1.6;color:#ddd;white-space:pre-wrap}.remotelink-dialog input{box-sizing:border-box;width:100%;margin:-8px 0 24px;padding:10px 12px;border:1px solid #666;border-radius:4px;color:#fff;background:#181818}.remotelink-dialog footer{display:flex!important;justify-content:flex-end!important;gap:10px!important}.remotelink-dialog button{width:auto!important;min-width:88px;padding:9px 16px;border:1px solid transparent;border-radius:4px;color:#101010;background:#79bcea;font:inherit;cursor:pointer}.remotelink-dialog button.secondary{border-color:#666;color:#eee;background:#333}.remotelink-dialog button.danger{color:#fff;background:#c64b55}.remotelink-dialog button:focus-visible,.remotelink-dialog input:focus-visible{outline:2px solid #8bc9f3;outline-offset:2px}`;
      dialog.querySelector("header").textContent = translatedValue(options.title || "确认操作");
      dialog.querySelector("p").textContent = translatedValue(String(message));
      const input = dialog.querySelector("input");
      if (options.input) {
        input.hidden = false;
        input.value = options.value || "";
        input.placeholder = translatedValue(options.placeholder || "请输入");
      }
      const cancel = dialog.querySelector('[value="cancel"]');
      cancel.textContent = translatedValue("取消");
      const confirm = dialog.querySelector('[value="confirm"]');
      confirm.textContent = translatedValue(options.confirmText || "确认");
      if (options.danger) confirm.classList.add("danger");
      const finish = (value) => { dialog.close(); dialog.remove(); style.remove(); resolve(value); };
      dialog.addEventListener("cancel", (event) => { event.preventDefault(); finish(options.input ? null : false); });
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) finish(options.input ? null : false);
      });
      dialog.addEventListener("close", () => {
        if (dialog.isConnected) finish(dialog.returnValue === "confirm" ? (options.input ? input.value : true) : (options.input ? null : false));
      });
      document.head.append(style);
      document.body.append(dialog);
      dialog.showModal();
      (options.input ? input : cancel).focus();
    });
  }
  window.RemoteLinkI18n = {
    language,
    preference,
    supported,
    t(value) {
      return translatedValue(value);
    },
    translation(value, locale) {
      return translatedValue(value, locale);
    },
    hasTranslation(value, locale) {
      return hasTranslatedValue(value, locale);
    },
    confirm(message, options = {}) {
      return openDialog(message, { danger: true, ...options });
    },
    prompt(message, options = {}) {
      return openDialog(message, { input: true, ...options });
    },
    setLanguage(value) {
      localStorage.setItem("remotelink-language", value);
      location.reload();
    },
  };
})();
