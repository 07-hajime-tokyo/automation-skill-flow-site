window.SKILL_FLOW_DATA = {
  generatedAt: "2026-07-01",
  glossary: [
    { term: "handoff JSON", plain: "次のAIへ渡す引き継ぎメモ" },
    { term: "latest.json", plain: "いちばん新しい確認結果" },
    { term: "runs/YYYY...", plain: "過去分を時刻つきで残す控え" },
    { term: "read-only", plain: "見るだけ。送信や変更はしない" },
    { term: "PAUSED", plain: "自動実行は一時停止中" },
  ],
  sheet: {
    title: "Codex Automation Runtime Ledger",
    url: "https://docs.google.com/spreadsheets/d/1yoca71Wp-2QPen8sp38xZ_cUx640oTc5fPXyWO6kBt0/edit",
    appendRange: "Run Log!A2:AG2",
  },
  mac: {
    model: "Mac mini",
    chip: "Apple M4",
    cpu: "10 cores",
    memory: "24GB",
    os: "macOS 26.5.1 (25F80)",
  },
  overview: {
    title: "現在の分割フロー",
    lead:
      "大きなToDo更新を、メッセージ確認、返信下書き、送料レビュー取得、出荷確認、公開監視、ToDo組み立てへ分ける構成です。各スキルはMac上で実行し、開始と終了を共通の計測レイヤーに記録します。非エンジニアも見られるように、読む場所、書く場所、触らない場所を分けて示します。",
    diagram: `flowchart LR
  M["automation-run-metrics<br/>開始・終了・Mac負荷を記録"] --> S1["1. business-message-check<br/>メッセージ確認"]
  M --> S2["2. reply-draft<br/>返信下書き"]
  M --> S3["3. fedex-cost-review<br/>送料レビュー取得"]
  M --> S4["4. fedex-cost-review-publish<br/>送料レビュー公開"]
  M --> S5["5. todo-assembly<br/>ToDo組み立て"]
  M --> S6["6. shipping-inventory-check<br/>出荷・入出庫確認"]
  M --> S7["7. site-publish-monitor<br/>サイト公開監視"]
  S1 --> J1["business-message-check/latest.json"]
  J1 --> S2
  S2 --> J2["reply-drafts/latest.json"]
  S3 --> J3["fedex-cost-review/latest.json"]
  J3 --> S4
  S4 --> J4["fedex-cost-review-publish/latest.json"]
  S6 --> J6["shipping-inventory-check/latest.json"]
  J1 --> S5
  J2 --> S5
  J6 --> S5
  J3 --> S5
  J4 --> S5
  S5 --> J5["ops-todo-site/data/todos.json<br/>todo-assembly/latest.json"]
  J5 --> S7
  S7 --> J7["site-publish-monitor/latest.json"]
  J7 --> S5
  M --> L["run-log.csv / run-log.jsonl"]
  M --> G["Google Sheets<br/>Runtime Ledger"]
  S1 -.禁止.-> X1["送信・外部変更・todos編集"]
  S2 -.禁止.-> X2["送信・Gmail下書き作成・live収集"]
  S3 -.禁止.-> X3["Sellsta更新・発送確定・todos編集"]
  S4 -.禁止.-> X4["live収集・ops-todo編集・秘匿情報公開"]
  S5 -.禁止.-> X5["live収集・推測・無断deploy"]
  S6 -.禁止.-> X6["発送作成・invoice編集・Sellsta更新"]
  S7 -.禁止.-> X7["修正・push・deploy・業務データ再収集"]`,
  },
  setupGuide: {
    title: "他PCでCodex/Claude作業環境を共有する",
    lead:
      "GitHubを正本にして、別PCでも同じAIメモ、手順、サイトを読めるようにするための最短手順です。ローカルは作業場、GitHubは履歴つきの正本、Vercelは見る場所として分けます。",
    tags: [
      "GitHubを正本にする",
      "Codex / Claude Code共通",
      "Vercelは閲覧場所",
      "秘密情報は残さない",
    ],
    flowNote:
      "新しいPCでは、まずGitHubから正本をcloneし、AIメモを読んでから作業します。公開は固定スクリプトを使い、Vercelのスコープ違いを避けます。",
    diagram: `flowchart LR
  A["新しいPC"] --> B["GitHubからclone"]
  B --> C["AGENTS / CLAUDE / ai-memoryを読む"]
  C --> D["CodexまたはClaude Codeで作業"]
  D --> E["git statusで差分確認"]
  E --> F["commit / push"]
  F --> G["Vercel公開URLで確認"]
  D --> H["必要ならCodexのターミナルを開く"]
  H --> I["cdで作業フォルダへ移動"]
  I --> D
  C --> J["docs/github-vercel-operations.md"]
  J --> K["npm run deploy:vercel -- サイト名"]
  K --> G`,
    repositories: [
      {
        label: "Memory",
        name: "todo-structure-lab",
        purpose: "AIメモ、会話ログ、GitHub/Vercel運用の正本。",
        github: "https://github.com/07-hajime-tokyo/todo-structure-lab",
        vercel: "https://todo-structure-lab.vercel.app/",
      },
      {
        label: "Food",
        name: "air-fryer-times",
        purpose: "エアフライヤー加熱時間メモの公開サイト。",
        github: "https://github.com/07-hajime-tokyo/air-fryer-times",
        vercel: "https://air-fryer-times.vercel.app/",
      },
      {
        label: "Flow",
        name: "automation-skill-flow-site",
        purpose: "スキル分割、手順、見る/書く場所の図解サイト。",
        github: "https://github.com/07-hajime-tokyo/automation-skill-flow-site",
        vercel: "https://automation-skill-flow-site.vercel.app/",
      },
    ],
    commandGroups: [
      {
        title: "初回セットアップ",
        kicker: "clone",
        note: "GitHub CLIにログイン済みなら、この3つをまとめて取得します。",
        commands: [
          "mkdir -p ~/Documents/codex-work",
          "cd ~/Documents/codex-work",
          "gh repo clone 07-hajime-tokyo/todo-structure-lab",
          "gh repo clone 07-hajime-tokyo/air-fryer-times",
          "gh repo clone 07-hajime-tokyo/automation-skill-flow-site",
        ],
      },
      {
        title: "作業開始",
        kicker: "pull",
        note: "作業前に最新化して、別PCの変更とぶつからないようにします。",
        commands: [
          "cd ~/Documents/codex-work/todo-structure-lab",
          "git pull --ff-only",
          "git status -sb",
        ],
      },
      {
        title: "Vercel公開",
        kicker: "deploy",
        note: "公開は固定スクリプトを使います。日常の公開でvercel --nameやvercel git connectは使いません。",
        commands: [
          "npm run deploy:vercel -- --list",
          "npm run deploy:vercel -- todo-structure-lab",
          "npm run deploy:vercel -- air-fryer-times",
          "npm run deploy:vercel -- automation-skill-flow-site",
        ],
      },
      {
        title: "GitHub CLI確認",
        kicker: "auth",
        note: "cloneやpushで止まる時は、まずGitHubのログイン状態を見ます。",
        commands: ["gh auth status", "git remote -v"],
      },
    ],
    readOrder: [
      "AGENTS.md",
      "CLAUDE.md",
      "docs/ai-memory.md",
      "docs/github-vercel-operations.md",
      "docs/system-map.md",
    ],
    terminal: {
      lead:
        "Codexアプリ内では、下部のTerminal/端末パネル、または`>_`のようなターミナルアイコンから開きます。見つからない時はMacのターミナルでも同じ作業ができます。",
      steps: [
        "Codex画面の下部パネルを広げる",
        "Terminal / 端末 / `>_` アイコンを開く",
        "作業したいリポジトリへ`cd`する",
        "Codexに「このフォルダで作業して」と伝える",
        "見つからない時はMacのTerminal.appで代用する",
      ],
      fallbackCommands: [
        "cd ~/Documents/codex-work/todo-structure-lab",
        "pwd",
        "git status -sb",
      ],
    },
    cautions: [
      "ローカルだけに置いたメモは、別PCでは見えない。継続価値があるものはGitHubへpushする。",
      "作業前は`git pull --ff-only`、作業後は`git status -sb`を見る。",
      "秘密情報、カード情報、OTP、認証トークン、生の私信はGitHubへ入れない。",
      "Vercel公開ではスコープ違いを避けるため、固定スクリプトを使う。",
      "同じファイルをCodexとClaude Codeで同時編集しない。",
    ],
  },
  skills: [
    {
      id: "business-message-check",
      step: "01",
      title: "業務メッセージ確認",
      skillName: "business-message-check",
      automationId: "automation",
      automationName: "業務メッセージ確認（サンプル）",
      status: "実装済み / PAUSED",
      schedule: "毎日 08:00",
      purpose:
        "eBay、WhatsApp、ChatWork、Gmailを読み取り専用で確認し、返信要否を分類したhandoff JSONを作ります。",
      meaningFlow: {
        lead:
          "このスキルの役割は、連絡を読んで「あなたが見るべきもの」と「自動化に任せてよいもの」を分け、次のAIへ渡せる引き継ぎメモにすることです。",
        steps: [
          {
            label: "見る",
            title: "連絡場所を確認",
            detail:
              "eBay、WhatsApp、ChatWork、Gmailを読み取り専用で見ます。送信やラベル変更はしません。",
            kind: "read",
          },
          {
            label: "分ける",
            title: "対応の意味を判断",
            detail:
              "返信が必要、確認だけ必要、参考情報、無視してよいものに分けます。",
            kind: "think",
            link: "分類",
          },
          {
            label: "残す",
            title: "引き継ぎJSON化",
            detail:
              "latest.jsonと時刻つき履歴に保存し、あとで同じ判断を追えるようにします。",
            kind: "write",
            link: "保存",
          },
          {
            label: "渡す",
            title: "後続スキルへ接続",
            detail:
              "返信下書きスキルとToDo組み立てスキルが読める形にして渡します。",
            kind: "handoff",
            link: "次へ",
          },
          {
            label: "守る",
            title: "外部操作はしない",
            detail:
              "送信、削除、アーカイブ、Git/Vercel更新、todos.json編集は行いません。",
            kind: "safety",
            link: "禁止範囲",
          },
        ],
      },
      input: [
        "/Users/ha_m/Documents/クリエイティブ/ops-todo-site/AGENTS.md",
        "/Users/ha_m/Documents/クリエイティブ/ops-todo-site/data/todos.json",
        "/Users/ha_m/.codex/automation-data/business-message-check/latest.json",
        "Chrome Profile 2 / 07.hajime.tokyo",
      ],
      output: [
        "/Users/ha_m/.codex/automation-data/business-message-check/latest.json",
        "/Users/ha_m/.codex/automation-data/business-message-check/runs/YYYYMMDD-HHMMSS.json",
      ],
      files: [
        "/Users/ha_m/.codex/skills/business-message-check/SKILL.md",
        "/Users/ha_m/.codex/skills/business-message-check/references/output-schema.md",
        "/Users/ha_m/.codex/skills/business-message-check/scripts/validate_message_check.py",
        "/Users/ha_m/.codex/automations/automation/automation.toml",
      ],
      counts: [
        { label: "needs-reply", value: "3" },
        { label: "needs-human-check", value: "2" },
        { label: "fyi", value: "4" },
        { label: "ignored", value: "4" },
      ],
      boundaries: [
        "送信、返信、アーカイブ、削除、ラベル変更をしない",
        "todos.json、Git、Vercel、Sellstaを変更しない",
        "値引き交渉や価格変更系は原則 ignored",
        "パスワード、OTP、住所などの秘匿情報は保存しない",
      ],
      diagrams: [
        {
          title: "依存関係と出力",
          type: "flowchart",
          code: `flowchart TD
  A["定期実行<br/>業務メッセージ確認（サンプル）"] --> B["automation-run-metrics<br/>開始ログ"]
  B --> C["business-message-check"]
  C --> D["ローカル文脈を読む<br/>AGENTS.md / todos.json / 前回latest.json"]
  C --> E["Chrome Profile 2<br/>07.hajime.tokyo"]
  E --> F["eBay Messages"]
  E --> G["WhatsApp Web"]
  E --> H["ChatWork Archive"]
  E --> I["Gmail"]
  D --> J["候補を分類"]
  F --> J
  G --> J
  H --> J
  I --> J
  J --> K["messageCandidates<br/>needs-reply / fyi / ignored / blocked"]
  K --> L["handoff JSON作成<br/>latest.json + runs/YYYYMMDD-HHMMSS.json"]
  L --> M["JSON検証"]
  M --> N["automation-run-metrics<br/>終了ログ"]
  N --> O["ローカル実行ログ<br/>run-log.csv / run-log.jsonl"]
  N --> P["Google Sheets台帳<br/>Codex Automation Runtime Ledger"]
  L --> Q["後続スキルへ渡す"]
  Q --> R["返信下書きスキル"]
  Q --> S["ToDo組み立てスキル"]
  C -.禁止.-> X["外部送信 / Gmail操作 / Git push / Vercel deploy / todos.json編集"]`,
        },
        {
          title: "実行順序",
          type: "sequence",
          code: `sequenceDiagram
  participant Cron as 定期実行
  participant Metrics as automation-run-metrics
  participant Skill as business-message-check
  participant Chrome as Chrome Profile 2
  participant Local as ローカルJSON
  participant Sheet as Google Sheets台帳
  Cron->>Metrics: start 実行時間計測開始
  Cron->>Skill: メッセージ確認開始
  Skill->>Local: AGENTS.md / todos.json / 前回latest.jsonを読む
  Skill->>Chrome: eBay / WhatsApp / ChatWork / Gmailを読み取り専用確認
  Skill->>Skill: 返信要否・重複・無視対象を分類
  Skill->>Local: latest.json と timestamped run JSON を保存
  Skill->>Local: JSON validation
  Cron->>Metrics: finish 所要時間・PC負荷を記録
  Metrics->>Local: run-log.csv / jsonl に追記
  Metrics->>Sheet: Run Log 2行目へ追記`,
        },
      ],
    },
    {
      id: "reply-draft",
      step: "02",
      title: "業務返信下書き",
      skillName: "reply-draft",
      automationId: "automation-2",
      automationName: "業務返信下書き（サンプル）",
      status: "実装済み / PAUSED",
      schedule: "毎日 08:20",
      purpose:
        "business-message-checkのhandoffを入力にして、送信しないレビュー用返信案とneeds-info項目を作ります。",
      input: [
        "/Users/ha_m/.codex/automation-data/business-message-check/latest.json",
        "/Users/ha_m/Documents/クリエイティブ/ops-todo-site/data/todos.json",
        "/Users/ha_m/.codex/skills/reply-draft/references/drafting-guidelines.md",
        "/Users/ha_m/.codex/skills/reply-draft/references/output-schema.md",
      ],
      output: [
        "/Users/ha_m/.codex/automation-data/reply-drafts/latest.json",
        "/Users/ha_m/.codex/automation-data/reply-drafts/runs/YYYYMMDD-HHMMSS.json",
      ],
      files: [
        "/Users/ha_m/.codex/skills/reply-draft/SKILL.md",
        "/Users/ha_m/.codex/skills/reply-draft/references/drafting-guidelines.md",
        "/Users/ha_m/.codex/skills/reply-draft/references/output-schema.md",
        "/Users/ha_m/.codex/skills/reply-draft/scripts/generate_reply_drafts.py",
        "/Users/ha_m/.codex/skills/reply-draft/scripts/validate_reply_drafts.py",
        "/Users/ha_m/.codex/automations/automation-2/automation.toml",
      ],
      counts: [
        { label: "ready-for-review", value: "1" },
        { label: "needs-info", value: "4" },
        { label: "skipped", value: "4" },
        { label: "blocked", value: "0" },
      ],
      boundaries: [
        "新しいメッセージ取得やlive source確認をしない",
        "送信、Gmail下書き作成、返信ボタン操作をしない",
        "未確認のシリアル、追跡番号、価格、日付を作らない",
        "後続のToDo組み立てに渡せるJSONだけを保存する",
      ],
      diagrams: [
        {
          title: "依存関係と出力",
          type: "flowchart",
          code: `flowchart TD
  A["定期実行<br/>業務返信下書き（サンプル）"] --> B["automation-run-metrics<br/>開始ログ"]
  B --> C["reply-draft"]
  C --> D["入力<br/>business-message-check/latest.json"]
  C --> E["読み取り専用<br/>todos.jsonで重複/古いdraft確認"]
  C --> F["ルール参照<br/>drafting-guidelines.md / output-schema.md"]
  D --> G["候補選別<br/>needs-reply / needs-human-check"]
  E --> G
  F --> H["安全な下書き生成"]
  G --> H
  H --> I["ready-for-review<br/>レビュー可能"]
  H --> J["needs-info<br/>未確認事項あり"]
  H --> K["skipped<br/>fyi / ignored 等"]
  I --> L["reply-drafts/latest.json<br/>runs/YYYYMMDD-HHMMSS.json"]
  J --> L
  K --> L
  L --> M["JSON検証"]
  M --> N["automation-run-metrics<br/>終了ログ"]
  N --> O["run-log.csv / jsonl"]
  N --> P["Google Sheets台帳"]
  L --> Q["後続<br/>ToDo組み立てスキル"]
  C -.禁止.-> X["送信 / Gmail下書き作成 / live source収集 / todos.json編集 / Git / Vercel"]`,
        },
        {
          title: "実行順序",
          type: "sequence",
          code: `sequenceDiagram
  participant Cron as 定期実行
  participant Metrics as automation-run-metrics
  participant Draft as reply-draft
  participant Input as message-check latest.json
  participant Rules as drafting-guidelines / schema
  participant Output as reply-drafts latest.json
  participant Sheet as Google Sheets台帳
  Cron->>Metrics: start
  Cron->>Draft: 下書き生成開始
  Draft->>Rules: ルールとスキーマを読む
  Draft->>Input: messageCandidatesを読む
  Draft->>Draft: needs-replyをdraft化 / needs-human-checkをneeds-info化
  Draft->>Output: latest.json + timestamped run JSON
  Draft->>Output: validate_reply_drafts.py
  Cron->>Metrics: finish
  Metrics->>Sheet: 実行時間と件数を追記`,
        },
      ],
    },
    {
      id: "fedex-cost-review",
      step: "03",
      title: "送料レビュー取得",
      skillName: "fedex-cost-review",
      automationId: "automation-3",
      automationName: "送料レビュー取得（サンプル）",
      status: "実装済み / PAUSED",
      schedule: "毎日 08:40",
      purpose:
        "eBay、Sellsta、FedEx、invoice-siteなどを読み取り専用で確認し、送料レビューに必要な注文・追跡・見積・請求・表示利益の事実をhandoff JSONにまとめます。",
      input: [
        "/Users/ha_m/Documents/クリエイティブ/ops-todo-site/AGENTS.md",
        "/Users/ha_m/Documents/クリエイティブ/ops-todo-site/data/todos.json",
        "/Users/ha_m/.codex/automation-data/business-message-check/latest.json",
        "/Users/ha_m/.codex/automation-data/reply-drafts/latest.json",
        "Chrome Profile 2 / 07.hajime.tokyo",
      ],
      output: [
        "/Users/ha_m/.codex/automation-data/fedex-cost-review/latest.json",
        "/Users/ha_m/.codex/automation-data/fedex-cost-review/runs/YYYYMMDD-HHMMSS.json",
      ],
      files: [
        "/Users/ha_m/.codex/skills/fedex-cost-review/SKILL.md",
        "/Users/ha_m/.codex/skills/fedex-cost-review/references/source-checklist.md",
        "/Users/ha_m/.codex/skills/fedex-cost-review/references/output-schema.md",
        "/Users/ha_m/.codex/skills/fedex-cost-review/scripts/validate_fedex_cost_review.py",
        "/Users/ha_m/.codex/automations/automation-3/automation.toml",
      ],
      counts: [
        { label: "ready-for-review", value: "0" },
        { label: "needs-info", value: "0" },
        { label: "blocked", value: "0" },
        { label: "records", value: "0" },
      ],
      boundaries: [
        "発送作成、発送確定、請求支払い、設定変更をしない",
        "Sellsta本体、todos.json、Git、Vercelを変更しない",
        "FedEx請求PDFの本文や買い手住所などの秘匿情報を保存しない",
        "金額が未確認なら null と missingFields に残し、推測しない",
      ],
      diagrams: [
        {
          title: "依存関係と出力",
          type: "flowchart",
          code: `flowchart TD
  A["定期実行<br/>送料レビュー取得（サンプル）"] --> B["automation-run-metrics<br/>開始ログ"]
  B --> C["fedex-cost-review"]
  C --> D["ローカル文脈を読む<br/>AGENTS.md / todos.json"]
  C --> E["前段handoff<br/>message-check / reply-drafts"]
  C --> F["Chrome Profile 2<br/>07.hajime.tokyo"]
  F --> G["eBay order / Seller Hub<br/>order ID・販売額・追跡番号"]
  F --> H["Sellsta<br/>送料表示・表示利益・sales no"]
  F --> I["FedEx Ship Manager<br/>見積・追跡状態"]
  F --> J["FedEx Billing<br/>請求送料・請求日"]
  F --> K["invoice-site<br/>仕入・入出庫文脈"]
  D --> L["レビュー候補を正規化"]
  E --> L
  G --> L
  H --> L
  I --> L
  J --> L
  K --> L
  L --> M["reviewRecords<br/>ready-for-review / needs-info / blocked"]
  M --> N["fedex-cost-review/latest.json<br/>runs/YYYYMMDD-HHMMSS.json"]
  N --> O["JSON検証"]
  O --> P["automation-run-metrics<br/>終了ログ"]
  P --> Q["run-log.csv / jsonl"]
  P --> R["Google Sheets台帳"]
  N --> S["後続<br/>送料レビュー公開スキル"]
  N --> T["後続<br/>ToDo組み立てスキル"]
  C -.禁止.-> X["発送確定 / Sellsta更新 / 請求支払い / todos.json編集 / Git / Vercel"]`,
        },
        {
          title: "実行順序",
          type: "sequence",
          code: `sequenceDiagram
  participant Cron as 定期実行
  participant Metrics as automation-run-metrics
  participant Skill as fedex-cost-review
  participant Local as local context
  participant Chrome as Chrome Profile 2
  participant Output as fedex-cost-review latest.json
  participant Sheet as Google Sheets台帳
  Cron->>Metrics: start
  Cron->>Skill: 送料レビュー取得開始
  Skill->>Local: AGENTS / todos / 前段handoff / prior latestを読む
  Skill->>Chrome: eBay / Sellsta / FedEx / invoice-siteを読み取り専用確認
  Skill->>Skill: 注文・追跡・送料・利益表示を正規化
  Skill->>Output: latest.json + timestamped run JSON
  Skill->>Output: validate_fedex_cost_review.py
  Cron->>Metrics: finish
  Metrics->>Sheet: 実行時間とレビュー件数を追記`,
        },
      ],
    },
    {
      id: "fedex-cost-review-publish",
      step: "04",
      title: "送料レビュー公開",
      skillName: "fedex-cost-review-publish",
      automationId: "automation-4",
      automationName: "送料レビュー公開（サンプル）",
      status: "実装済み / PAUSED",
      schedule: "毎日 09:00",
      purpose:
        "fedex-cost-reviewのhandoff JSONを入力にして、追跡番号や注文番号をマスクした公開用サイトデータを作り、専用repoがある場合だけfedex-review.jsonへ反映します。",
      input: [
        "/Users/ha_m/.codex/automation-data/fedex-cost-review/latest.json",
        "/Users/ha_m/.codex/automation-data/fedex-cost-review-publish/latest.json",
        "/Users/ha_m/Documents/クリエイティブ/fedex-cost-review",
      ],
      output: [
        "/Users/ha_m/.codex/automation-data/fedex-cost-review-publish/latest.json",
        "/Users/ha_m/.codex/automation-data/fedex-cost-review-publish/runs/YYYYMMDD-HHMMSS.json",
        "/Users/ha_m/Documents/クリエイティブ/fedex-cost-review/data/fedex-review.json",
      ],
      files: [
        "/Users/ha_m/.codex/skills/fedex-cost-review-publish/SKILL.md",
        "/Users/ha_m/.codex/skills/fedex-cost-review-publish/references/publish-guidelines.md",
        "/Users/ha_m/.codex/skills/fedex-cost-review-publish/references/output-schema.md",
        "/Users/ha_m/.codex/skills/fedex-cost-review-publish/scripts/build_review_site_data.py",
        "/Users/ha_m/.codex/skills/fedex-cost-review-publish/scripts/validate_review_publish.py",
        "/Users/ha_m/.codex/automations/automation-4/automation.toml",
      ],
      counts: [
        { label: "public-records", value: "0" },
        { label: "excluded", value: "0" },
        { label: "blocked", value: "0" },
        { label: "site-written", value: "0" },
      ],
      boundaries: [
        "live business sourcesを開かず、3つ目のJSONだけを入力にする",
        "フル追跡番号、フル注文番号、買い手連絡先、FedEx請求PDF本文を公開しない",
        "書き込み先はfedex-cost-review repoとpublish handoff JSONだけにする",
        "ops-todo-site、Sellsta、FedEx本体、返信下書きを変更しない",
      ],
      diagrams: [
        {
          title: "依存関係と出力",
          type: "flowchart",
          code: `flowchart TD
  A["定期実行<br/>送料レビュー公開（サンプル）"] --> B["automation-run-metrics<br/>開始ログ"]
  B --> C["fedex-cost-review-publish"]
  C --> D["入力<br/>fedex-cost-review/latest.json"]
  C --> E["前回publish<br/>latest.json"]
  C --> F["公開ルール参照<br/>publish-guidelines / output-schema"]
  D --> G["公開可否を判定"]
  E --> G
  F --> H["マスク済みsiteData生成"]
  G --> H
  H --> I["フルIDを除外<br/>order / tracking / invoice末尾のみ"]
  H --> J["publicRecords / excluded / blocked"]
  J --> K["publish latest.json<br/>runs/YYYYMMDD-HHMMSS.json"]
  J --> L["site rootがある場合のみ<br/>fedex-cost-review/data/fedex-review.json"]
  K --> M["JSON検証"]
  L --> M
  M --> N["automation-run-metrics<br/>終了ログ"]
  N --> O["run-log.csv / jsonl"]
  N --> P["Google Sheets台帳"]
  L --> Q["任意<br/>fedex-cost-review repo publish"]
  C -.禁止.-> X["live収集 / ops-todo編集 / Sellsta更新 / 秘匿情報公開"]`,
        },
        {
          title: "実行順序",
          type: "sequence",
          code: `sequenceDiagram
  participant Cron as 定期実行
  participant Metrics as automation-run-metrics
  participant Publish as fedex-cost-review-publish
  participant Input as fedex-cost-review latest.json
  participant Builder as build_review_site_data.py
  participant Output as publish latest.json
  participant Site as fedex-review.json
  participant Sheet as Google Sheets台帳
  Cron->>Metrics: start
  Cron->>Publish: 公開用データ生成開始
  Publish->>Input: 3つ目のreviewRecordsを読む
  Publish->>Builder: フルIDをマスクしてsiteDataへ変換
  Builder->>Output: latest.json + timestamped run JSON
  Builder->>Site: site rootがあればdata/fedex-review.jsonを書く
  Publish->>Output: validate_review_publish.py
  Cron->>Metrics: finish
  Metrics->>Sheet: 実行時間と公開件数を追記`,
        },
      ],
    },
    {
      id: "todo-assembly",
      step: "05",
      title: "ToDo組み立て",
      skillName: "todo-assembly",
      automationId: "todo-2",
      automationName: "ToDo組み立て（サンプル）",
      status: "実装済み / PAUSED",
      schedule: "毎日 09:20",
      purpose:
        "前段スキルのhandoff JSONだけを入力にして、ops-todo-siteのtodos.jsonを表示用に組み立てます。完了履歴を保持し、summary、focus、sources、activityを再計算します。",
      input: [
        "/Users/ha_m/.codex/automation-data/business-message-check/latest.json",
        "/Users/ha_m/.codex/automation-data/reply-drafts/latest.json",
        "/Users/ha_m/.codex/automation-data/shipping-inventory-check/latest.json",
        "/Users/ha_m/.codex/automation-data/fedex-cost-review/latest.json（任意）",
        "/Users/ha_m/.codex/automation-data/fedex-cost-review-publish/latest.json（任意）",
        "/Users/ha_m/Documents/クリエイティブ/ops-todo-site/data/todos.json",
      ],
      output: [
        "/Users/ha_m/Documents/クリエイティブ/ops-todo-site/data/todos.json",
        "/Users/ha_m/.codex/automation-data/todo-assembly/latest.json",
        "/Users/ha_m/.codex/automation-data/todo-assembly/runs/YYYYMMDD-HHMMSS.json",
        "/Users/ha_m/.codex/automation-data/todo-assembly/backups/todos-YYYYMMDD-HHMMSS.json",
      ],
      files: [
        "/Users/ha_m/.codex/skills/todo-assembly/SKILL.md",
        "/Users/ha_m/.codex/skills/todo-assembly/references/assembly-rules.md",
        "/Users/ha_m/.codex/skills/todo-assembly/references/output-schema.md",
        "/Users/ha_m/.codex/skills/todo-assembly/scripts/assemble_todos.py",
        "/Users/ha_m/.codex/skills/todo-assembly/scripts/validate_todo_assembly.py",
        "/Users/ha_m/.codex/automations/todo-2/automation.toml",
      ],
      counts: [
        { label: "created", value: "1" },
        { label: "updated", value: "4" },
        { label: "active", value: "30" },
        { label: "completed", value: "18" },
        { label: "missing inputs", value: "3" },
      ],
      boundaries: [
        "ブラウザやlive業務ソースを開かず、ローカルhandoff JSONだけを読む",
        "完了済みタスク、completedAt、過去evidenceを削除しない",
        "送料、利益、返信根拠、追跡番号、価格、日付を推測しない",
        "サンプルautomationではGit push / Vercel deployをしない",
      ],
      diagrams: [
        {
          title: "依存関係と出力",
          type: "flowchart",
          code: `flowchart TD
  A["定期実行<br/>ToDo組み立て（サンプル）"] --> B["automation-run-metrics<br/>開始ログ"]
  B --> C["todo-assembly"]
  C --> D["既存dashboard<br/>ops-todo-site/data/todos.json"]
  C --> E["message-check<br/>latest.json"]
  C --> F["reply-drafts<br/>latest.json"]
  C --> G["shipping-inventory<br/>latest.json（任意）"]
  C --> H["fedex-cost-review<br/>latest.json（任意）"]
  C --> I["fedex-review-publish<br/>latest.json（任意）"]
  D --> J["完了履歴を保持"]
  E --> K["needs-reply / needs-human-checkを反映"]
  F --> K
  G --> L["出荷・入庫・海外発送候補を反映"]
  H --> M["送料レビューtaskまたはsource反映"]
  I --> M
  J --> N["tasksをupsert<br/>削除なし"]
  K --> N
  L --> N
  M --> N
  N --> O["summary / focus / counts<br/>sources / activityを再計算"]
  O --> P["todos.jsonへ書き込み<br/>--write-todos時のみ"]
  O --> Q["todo-assembly/latest.json<br/>runs/YYYYMMDD-HHMMSS.json"]
  P --> R["JSON検証"]
  Q --> R
  R --> S["automation-run-metrics<br/>終了ログ"]
  S --> T["run-log.csv / jsonl"]
  S --> U["Google Sheets台帳"]
  C -.禁止.-> X["live収集 / 推測補完 / 完了履歴削除 / Git push / Vercel deploy"]`,
        },
        {
          title: "実行順序",
          type: "sequence",
          code: `sequenceDiagram
  participant Cron as 定期実行
  participant Metrics as automation-run-metrics
  participant Assembly as todo-assembly
  participant Inputs as local handoff JSON
  participant Todos as ops-todo-site todos.json
  participant Output as todo-assembly latest.json
  participant Sheet as Google Sheets台帳
  Cron->>Metrics: start
  Cron->>Assembly: 組み立て開始
  Assembly->>Todos: 既存tasks / completed履歴を読む
  Assembly->>Inputs: message / draft / shipping / fedex handoffを読む
  Assembly->>Assembly: dedupeしてactive taskをupsert
  Assembly->>Assembly: summary / focus / countsを再計算
  Assembly->>Todos: backup後にtodos.jsonを書き込み
  Assembly->>Output: latest.json + timestamped run JSON
  Assembly->>Output: validate_todo_assembly.py
  Cron->>Metrics: finish
  Metrics->>Sheet: 実行時間と作成/更新件数を追記`,
        },
      ],
    },
    {
      id: "shipping-inventory-check",
      step: "06",
      title: "出荷・入出庫確認",
      skillName: "shipping-inventory-check",
      automationId: "automation-5",
      automationName: "出荷・入出庫確認（サンプル）",
      status: "実装済み / PAUSED",
      schedule: "毎日 09:10",
      purpose:
        "eBay Seller Hubとinvoice-siteを読み取り専用で確認し、出荷待ち、入庫、在庫、出庫登録、海外発送準備の候補をhandoff JSONにまとめます。",
      input: [
        "/Users/ha_m/Documents/クリエイティブ/ops-todo-site/AGENTS.md",
        "/Users/ha_m/Documents/クリエイティブ/ops-todo-site/data/todos.json",
        "/Users/ha_m/.codex/automation-data/business-message-check/latest.json",
        "/Users/ha_m/.codex/automation-data/reply-drafts/latest.json",
        "eBay Seller Hub Awaiting shipment",
        "invoice-site deliveries / order-management / purchases / overseas-shipping",
        "Chrome Profile 2 / 07.hajime.tokyo",
      ],
      output: [
        "/Users/ha_m/.codex/automation-data/shipping-inventory-check/latest.json",
        "/Users/ha_m/.codex/automation-data/shipping-inventory-check/runs/YYYYMMDD-HHMMSS.json",
      ],
      files: [
        "/Users/ha_m/.codex/skills/shipping-inventory-check/SKILL.md",
        "/Users/ha_m/.codex/skills/shipping-inventory-check/references/source-checklist.md",
        "/Users/ha_m/.codex/skills/shipping-inventory-check/references/output-schema.md",
        "/Users/ha_m/.codex/skills/shipping-inventory-check/scripts/validate_shipping_inventory_check.py",
        "/Users/ha_m/.codex/automations/automation-5/automation.toml",
      ],
      counts: [
        { label: "ready-to-ship", value: "0" },
        { label: "stock-check", value: "0" },
        { label: "inbound-check", value: "0" },
        { label: "overseas", value: "0" },
        { label: "blocked", value: "0" },
      ],
      boundaries: [
        "eBay Seller Hubとinvoice-siteは読み取り専用で確認する",
        "発送作成、ラベル購入、発送確定、追跡登録、invoice編集をしない",
        "Sellsta本体更新、送料差額計算、返信文確定をしない",
        "買い手住所、電話番号、個人メール、OTP、cookie、私的文書本文を保存しない",
      ],
      diagrams: [
        {
          title: "依存関係と出力",
          type: "flowchart",
          code: `flowchart TD
  A["定期実行<br/>出荷・入出庫確認（サンプル）"] --> B["automation-run-metrics<br/>開始ログ"]
  B --> C["shipping-inventory-check"]
  C --> D["ローカル文脈<br/>AGENTS.md / todos.json"]
  C --> E["前段handoff<br/>message-check / reply-drafts"]
  C --> F["Chrome Profile 2<br/>07.hajime.tokyo"]
  F --> G["eBay Seller Hub<br/>Awaiting shipment"]
  F --> H["invoice-site<br/>deliveries"]
  F --> I["invoice-site<br/>order-management"]
  F --> J["invoice-site<br/>purchases"]
  F --> K["invoice-site<br/>overseas-shipping"]
  D --> L["候補を正規化"]
  E --> L
  G --> L
  H --> L
  I --> L
  J --> L
  K --> L
  L --> M["shippingCandidates<br/>ready / stock / inbound / outbound / overseas / blocked"]
  M --> N["shipping-inventory-check/latest.json<br/>runs/YYYYMMDD-HHMMSS.json"]
  N --> O["JSON検証"]
  O --> P["automation-run-metrics<br/>終了ログ"]
  P --> Q["run-log.csv / jsonl"]
  P --> R["Google Sheets台帳"]
  N --> S["後続<br/>ToDo組み立てスキル"]
  C -.禁止.-> X["発送作成 / ラベル購入 / 発送確定 / invoice編集 / Sellsta更新 / 送料差額計算"]`,
        },
        {
          title: "実行順序",
          type: "sequence",
          code: `sequenceDiagram
  participant Cron as 定期実行
  participant Metrics as automation-run-metrics
  participant Skill as shipping-inventory-check
  participant Local as local context
  participant Chrome as Chrome Profile 2
  participant Output as shipping inventory latest.json
  participant Todo as todo-assembly
  participant Sheet as Google Sheets台帳
  Cron->>Metrics: start
  Cron->>Skill: 出荷・入出庫確認開始
  Skill->>Local: AGENTS / todos / 前段handoff / prior latestを読む
  Skill->>Chrome: eBay Seller Hubとinvoice-siteを読み取り専用確認
  Skill->>Skill: 出荷待ち・入庫・出庫・海外発送候補を正規化
  Skill->>Output: latest.json + timestamped run JSON
  Skill->>Output: validate_shipping_inventory_check.py
  Cron->>Metrics: finish
  Metrics->>Sheet: 実行時間と候補件数を追記
  Output->>Todo: 次の09:20 ToDo組み立てへ渡す`,
        },
      ],
    },
    {
      id: "site-publish-monitor",
      step: "07",
      title: "サイト公開監視",
      skillName: "site-publish-monitor",
      automationId: "automation-6",
      automationName: "サイト公開監視（サンプル）",
      status: "実装済み / PAUSED",
      schedule: "毎日 10:00",
      purpose:
        "ops-todo-siteとFedExレビューサイトの公開URL、ローカルrepo、Git/Vercelメタデータを照合し、古いデプロイや公開JSON差分をhandoff JSONにまとめます。",
      input: [
        "/Users/ha_m/Documents/クリエイティブ/ops-todo-site",
        "/Users/ha_m/Documents/クリエイティブ/fedex-cost-review（任意）",
        "https://ops-todo-site.vercel.app/",
        "https://ops-todo-site.vercel.app/data/todos.json",
        "https://fedex-cost-review.vercel.app/",
        "git status / git log -1 / .vercel/project.json",
      ],
      output: [
        "/Users/ha_m/.codex/automation-data/site-publish-monitor/latest.json",
        "/Users/ha_m/.codex/automation-data/site-publish-monitor/runs/YYYYMMDD-HHMMSS.json",
      ],
      files: [
        "/Users/ha_m/.codex/skills/site-publish-monitor/SKILL.md",
        "/Users/ha_m/.codex/skills/site-publish-monitor/references/monitor-targets.md",
        "/Users/ha_m/.codex/skills/site-publish-monitor/references/output-schema.md",
        "/Users/ha_m/.codex/skills/site-publish-monitor/scripts/run_site_publish_monitor.py",
        "/Users/ha_m/.codex/skills/site-publish-monitor/scripts/validate_site_publish_monitor.py",
        "/Users/ha_m/.codex/automations/automation-6/automation.toml",
      ],
      counts: [
        { label: "targets", value: "2" },
        { label: "public-ok", value: "2" },
        { label: "warnings", value: "6" },
        { label: "drift", value: "4" },
        { label: "blockers", value: "0" },
      ],
      boundaries: [
        "公開URL、ローカルrepo、Git/Vercelメタデータだけを見る",
        "修正、commit、push、pull、reset、checkout、merge、Vercel deployをしない",
        "Chromeや業務ソースを開かず、新しい業務データを集めない",
        "警告があれば次回ToDo組み立てで1件のsite-monitorタスクに集約する",
      ],
      diagrams: [
        {
          title: "依存関係と出力",
          type: "flowchart",
          code: `flowchart TD
  A["定期実行<br/>サイト公開監視（サンプル）"] --> B["automation-run-metrics<br/>開始ログ"]
  B --> C["site-publish-monitor"]
  C --> D["ローカルrepo<br/>ops-todo-site"]
  C --> E["任意ローカルrepo<br/>fedex-cost-review"]
  C --> F["Git metadata<br/>status / log -1 / remote"]
  C --> G["Vercel link<br/>.vercel/project.json"]
  C --> H["公開HTML<br/>ops-todo-site.vercel.app"]
  C --> I["公開JSON<br/>/data/todos.json"]
  C --> J["公開HTML<br/>fedex-cost-review.vercel.app"]
  D --> K["local index title<br/>local todos.json"]
  H --> L["title比較<br/>旧タイトル退行検出"]
  I --> M["updatedAt / headline比較"]
  E --> N["missingならwarning"]
  F --> O["dirty repo検出"]
  G --> P["project link確認"]
  K --> L
  K --> M
  L --> Q["monitorIssues"]
  M --> Q
  N --> Q
  O --> Q
  P --> Q
  Q --> R["site-publish-monitor/latest.json<br/>runs/YYYYMMDD-HHMMSS.json"]
  R --> S["JSON検証"]
  S --> T["automation-run-metrics<br/>終了ログ"]
  T --> U["run-log.csv / jsonl"]
  T --> V["Google Sheets台帳"]
  R --> W["次回<br/>ToDo組み立てスキル"]
  C -.禁止.-> X["修正 / commit / push / pull / deploy / 業務データ再収集"]`,
        },
        {
          title: "実行順序",
          type: "sequence",
          code: `sequenceDiagram
  participant Cron as 定期実行
  participant Metrics as automation-run-metrics
  participant Monitor as site-publish-monitor
  participant Local as local repos
  participant Public as public Vercel URLs
  participant Output as site monitor latest.json
  participant Todo as todo-assembly
  participant Sheet as Google Sheets台帳
  Cron->>Metrics: start
  Cron->>Monitor: 公開監視開始
  Monitor->>Local: git status / log / .vercel / local todos.jsonを読む
  Monitor->>Public: ops-todo-site HTMLとpublic todos.jsonを取得
  Monitor->>Public: FedEx review public HTMLを取得
  Monitor->>Monitor: title / updatedAt / headline / repo stateを比較
  Monitor->>Output: latest.json + timestamped run JSON
  Monitor->>Output: validate_site_publish_monitor.py
  Cron->>Metrics: finish
  Metrics->>Sheet: 実行時間と警告件数を追記
  Output->>Todo: 次回ToDo組み立てで警告タスク化`,
        },
      ],
    },
  ],
  metrics: {
    title: "共通の実行時間・負荷計測",
    lead:
      "各スキルは開始時にrunIdを作り、終了時に秒数、ステータス、件数、Macスペック、負荷をローカルCSV/JSONLとGoogle Sheetsへ残します。",
    localLog: "/Users/ha_m/.codex/automation-data/run-metrics/run-log.csv",
    jsonlLog: "/Users/ha_m/.codex/automation-data/run-metrics/run-log.jsonl",
    recorder: "/Users/ha_m/.codex/skills/automation-run-metrics/scripts/record_run.py",
    diagram: `flowchart TD
  A["各スキル開始"] --> B["record_run.py start"]
  B --> C["runId発行"]
  C --> D["スキル本体実行"]
  D --> E["handoff JSON検証"]
  E --> F["record_run.py finish"]
  F --> G["durationSec / durationMin"]
  F --> H["Mac specs<br/>model / chip / cores / memory / OS"]
  F --> I["load avg / memory free"]
  F --> J["結果件数<br/>needs-reply / ready-for-review 等"]
  G --> K["run-log.csv<br/>新しい行が上"]
  H --> K
  I --> K
  J --> K
  K --> L["Google Sheets<br/>Run Log 2行目へ追記"]`,
  },
  future: {
    title: "スキル追加時の型",
    lead:
      "3つ目以降も、スキル定義、入出力、禁止事項、計測、図解を同じ順番で追加すると管理しやすくなります。",
    checklist: [
      "SKILL.mdに目的、入力、出力、禁止事項を書く",
      "automation-run-metricsのstart/finishをプロンプトに入れる",
      "latest.jsonとruns/YYYYMMDD-HHMMSS.jsonを保存する",
      "validatorまたはjson.toolで出力を検証する",
      "Runtime LedgerのSkill Catalogへ追加する",
      "このサイトのdata.jsへスキル情報とMermaid図を追加する",
    ],
    diagram: `flowchart LR
  A["新しいスキル案"] --> B["SKILL.md<br/>目的・境界・Macパス"]
  B --> C["automation.toml<br/>スケジュール・prompt"]
  C --> D["実行テスト"]
  D --> E["latest.json / runs JSON"]
  E --> F["validator"]
  F --> G["record_run.py finish"]
  G --> H["Runtime Ledger"]
  E --> I["この図解サイト<br/>data.jsへ追加"]`,
  },
};
