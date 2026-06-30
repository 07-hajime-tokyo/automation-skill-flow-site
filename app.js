const data = window.SKILL_FLOW_DATA;
const state = { activeView: "overview" };

if (window.mermaid) {
  window.mermaid.initialize({
    startOnLoad: false,
    securityLevel: "loose",
    theme: "base",
    flowchart: {
      curve: "basis",
      nodeSpacing: 42,
      rankSpacing: 54,
    },
    themeVariables: {
      primaryColor: "#fff7ed",
      primaryBorderColor: "#f97316",
      primaryTextColor: "#1f2933",
      secondaryColor: "#ffffff",
      secondaryBorderColor: "#cbd5e1",
      tertiaryColor: "#f1f5f9",
      tertiaryBorderColor: "#94a3b8",
      lineColor: "#8a97a3",
      textColor: "#1f2933",
      clusterBkg: "#ffedd5",
      clusterBorder: "#fb923c",
      edgeLabelBackground: "#ffffff",
      fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    },
  });
}

const views = [
  { id: "overview", label: "全体", kicker: "System" },
  { id: "setup-guide", label: "環境共有", kicker: "Setup" },
  ...data.skills.map((skill) => ({
    id: skill.id,
    label: `${skill.step}. ${skill.title}`,
    kicker: skill.skillName,
  })),
  { id: "metrics", label: "計測", kicker: "Runtime" },
  { id: "future", label: "追加時の型", kicker: "Template" },
];

const initialView = window.location.hash.slice(1);
if (views.some((view) => view.id === initialView)) {
  state.activeView = initialView;
}

function textEl(tagName, className, text) {
  const el = document.createElement(tagName);
  if (className) el.className = className;
  el.textContent = text;
  return el;
}

function panel(title, eyebrow) {
  const section = document.createElement("section");
  section.className = "panel";
  if (eyebrow) section.appendChild(textEl("p", "eyebrow", eyebrow));
  section.appendChild(textEl("h2", "", title));
  return section;
}

function renderMermaid(code, type = "flowchart") {
  const wrap = document.createElement("div");
  wrap.className = `diagram-shell ${type}`;
  const pre = document.createElement("pre");
  pre.className = "mermaid";
  pre.textContent = code;
  wrap.appendChild(pre);
  return wrap;
}

function noteEl(text) {
  return textEl("p", "diagram-note", text);
}

function renderTags(items) {
  const row = document.createElement("div");
  row.className = "tag-row";
  items.forEach((item) => row.appendChild(textEl("span", "tag", item)));
  return row;
}

function renderPathList(title, items) {
  const group = document.createElement("div");
  group.className = "path-group";
  group.appendChild(textEl("h3", "", title));
  const list = document.createElement("ul");
  list.className = "path-list";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  group.appendChild(list);
  return group;
}

function renderStats(items) {
  const grid = document.createElement("div");
  grid.className = "stats-grid";
  items.forEach((item) => {
    const stat = document.createElement("div");
    stat.className = "stat";
    stat.appendChild(textEl("span", "stat-value", item.value));
    stat.appendChild(textEl("span", "stat-label", item.label));
    grid.appendChild(stat);
  });
  return grid;
}

function renderMiniList(items) {
  const list = document.createElement("ul");
  list.className = "mini-list";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  return list;
}

function renderCommandBlock(lines) {
  const pre = document.createElement("pre");
  pre.className = "command-block";
  const code = document.createElement("code");
  code.textContent = Array.isArray(lines) ? lines.join("\n") : lines;
  pre.appendChild(code);
  return pre;
}

function renderGlossary(items) {
  const glossary = document.createElement("div");
  glossary.className = "glossary";
  items.forEach((item) => {
    const term = document.createElement("span");
    term.className = "glossary-item";
    term.appendChild(textEl("strong", "", item.term));
    term.appendChild(document.createTextNode(item.plain));
    glossary.appendChild(term);
  });
  return glossary;
}

function renderAccessGuide(skill) {
  const accessPanel = panel("このスキルで見る/書く場所", "file access");
  accessPanel.appendChild(
    textEl(
      "p",
      "muted",
      "スキル作成時は、最初に読むもの、必要な時だけ読むもの、書き出すものを分けると、メモリ消費と確認時間を抑えられます。",
    ),
  );

  const grid = document.createElement("div");
  grid.className = "access-grid";
  [
    {
      label: "読む",
      title: "入力・前提",
      note: "作業の判断材料。基本は見るだけです。",
      items: skill.input,
    },
    {
      label: "書く",
      title: "出力",
      note: "次のスキルへ渡す結果です。",
      items: skill.output,
    },
    {
      label: "参照",
      title: "関連ファイル",
      note: "ルール、型、検証スクリプトの置き場です。",
      items: skill.files,
    },
  ].forEach((card) => {
    const item = document.createElement("article");
    item.className = "access-card";
    item.appendChild(textEl("span", "access-label", card.label));
    item.appendChild(textEl("h3", "", card.title));
    item.appendChild(textEl("p", "muted compact", card.note));
    item.appendChild(renderMiniList(card.items.slice(0, 4)));
    if (card.items.length > 4) {
      item.appendChild(textEl("p", "muted compact", `ほか ${card.items.length - 4} 件`));
    }
    grid.appendChild(item);
  });

  accessPanel.appendChild(grid);
  return accessPanel;
}

function escapeMermaidLabel(value) {
  return String(value).replaceAll('"', "'").replaceAll("\n", "<br/>");
}

function getMeaningFlow(skill) {
  return (
    skill.meaningFlow || {
      lead: "このスキルが何を読み、何を判断し、何を次へ渡すかを先に見ます。",
      steps: [
        {
          label: "見る",
          title: "必要な情報だけ読む",
          detail: "入力ファイルや必要な画面を確認します。基本は読み取り専用です。",
          kind: "read",
        },
        {
          label: "考える",
          title: "意味づけする",
          detail: "集めた情報を、次に扱いやすい形へ分類または整形します。",
          kind: "think",
        },
        {
          label: "残す",
          title: "JSONに保存する",
          detail: "最新結果と履歴を残し、次回や後続スキルが読める状態にします。",
          kind: "write",
        },
        {
          label: "渡す",
          title: "次のスキルへ渡す",
          detail: "人間の確認や後続スキルに必要な情報だけを渡します。",
          kind: "handoff",
        },
      ],
    }
  );
}

function buildMeaningDiagram(steps) {
  const nodes = steps
    .map(
      (step, index) =>
        `  N${index}["${escapeMermaidLabel(step.label)}<br/>${escapeMermaidLabel(step.title)}"]`,
    )
    .join("\n");
  const edges = steps
    .slice(0, -1)
    .map((step, index) => {
      const nextStep = steps[index + 1];
      const link = nextStep.link ? `|${escapeMermaidLabel(nextStep.link)}|` : "";
      return `  N${index} -->${link} N${index + 1}`;
    })
    .join("\n");
  const classes = steps.map((step, index) => `  class N${index} ${step.kind || "think"}`).join("\n");

  return `flowchart LR
${nodes}
${edges}
${classes}
  classDef read fill:#f8fafc,stroke:#94a3b8,stroke-width:2px,color:#1f2933;
  classDef think fill:#fff7ed,stroke:#fb923c,stroke-width:2px,color:#1f2933;
  classDef write fill:#ffedd5,stroke:#f97316,stroke-width:3px,color:#1f2933;
  classDef handoff fill:#ecfdf5,stroke:#10b981,stroke-width:2px,color:#1f2933;
  classDef safety fill:#fff1f2,stroke:#f43f5e,stroke-width:2px,color:#1f2933;`;
}

function renderMeaningFlow(skill) {
  const flow = getMeaningFlow(skill);
  const meaningPanel = panel("意味で見る流れ", "plain flow");
  meaningPanel.appendChild(textEl("p", "muted", flow.lead));
  meaningPanel.appendChild(renderMermaid(buildMeaningDiagram(flow.steps), "meaning"));

  const grid = document.createElement("div");
  grid.className = "meaning-grid";
  flow.steps.forEach((step) => {
    const card = document.createElement("article");
    card.className = `meaning-card ${step.kind || "think"}`;
    card.appendChild(textEl("span", "meaning-label", step.label));
    card.appendChild(textEl("h3", "", step.title));
    card.appendChild(textEl("p", "muted compact", step.detail));
    grid.appendChild(card);
  });
  meaningPanel.appendChild(grid);
  return meaningPanel;
}

function renderDiagramPanels(diagrams) {
  const wrap = document.createElement("div");
  wrap.className = "diagram-grid";
  diagrams.forEach((diagram) => {
    const diagramPanel = panel(diagram.title, diagram.type);
    diagramPanel.appendChild(
      noteEl(
        diagram.type === "sequence"
          ? "上から順に、誰が何を読み書きするかを会話の流れとして見ます。"
          : "どの情報を読み、どのファイルへ書き、どこから先は触らないかを見ます。",
      ),
    );
    diagramPanel.appendChild(renderMermaid(diagram.code, diagram.type));
    wrap.appendChild(diagramPanel);
  });
  return wrap;
}

function renderOverview(content) {
  const header = document.createElement("section");
  header.className = "intro";
  header.appendChild(textEl("p", "eyebrow", `Updated ${data.generatedAt}`));
  header.appendChild(textEl("h2", "", data.overview.title));
  header.appendChild(textEl("p", "lead", data.overview.lead));
  header.appendChild(
    renderTags([
      `${data.mac.model} / ${data.mac.chip}`,
      `${data.mac.cpu} / ${data.mac.memory}`,
      data.mac.os,
    ]),
  );
  header.appendChild(renderGlossary(data.glossary));
  content.appendChild(header);

  const systemPanel = panel("全体のつながり", "overview");
  systemPanel.appendChild(
    noteEl("上段は共通の計測、中央は分割したスキル、下段は保存先と次の処理です。"),
  );
  systemPanel.appendChild(renderMermaid(data.overview.diagram));
  content.appendChild(systemPanel);

  const compact = document.createElement("div");
  compact.className = "compact-grid";
  const skillPanel = panel("実装済みスキル", "skills");
  skillPanel.appendChild(
    renderStats([
      { label: "split skills", value: String(data.skills.length) },
      { label: "latest-first ledger", value: "A2" },
      { label: "local execution", value: "Mac" },
    ]),
  );
  compact.appendChild(skillPanel);

  const ledger = panel("記録先", "metrics");
  const link = document.createElement("a");
  link.className = "plain-link";
  link.href = data.sheet.url;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = data.sheet.title;
  ledger.appendChild(link);
  ledger.appendChild(textEl("p", "muted", `Append range: ${data.sheet.appendRange}`));
  compact.appendChild(ledger);
  content.appendChild(compact);
}

function renderSetupGuide(content) {
  const setup = data.setupGuide;
  const header = document.createElement("section");
  header.className = "intro";
  header.appendChild(textEl("p", "eyebrow", "shared workspace"));
  header.appendChild(textEl("h2", "", setup.title));
  header.appendChild(textEl("p", "lead", setup.lead));
  header.appendChild(renderTags(setup.tags));
  content.appendChild(header);

  const flowPanel = panel("全体の流れ", "setup flow");
  flowPanel.appendChild(noteEl(setup.flowNote));
  flowPanel.appendChild(renderMermaid(setup.diagram));
  content.appendChild(flowPanel);

  const reposPanel = panel("3つの正本", "github / vercel");
  const repoGrid = document.createElement("div");
  repoGrid.className = "setup-grid";
  setup.repositories.forEach((repo) => {
    const card = document.createElement("article");
    card.className = "setup-card";
    card.appendChild(textEl("span", "access-label", repo.label));
    card.appendChild(textEl("h3", "", repo.name));
    card.appendChild(textEl("p", "muted compact", repo.purpose));
    const gitLink = document.createElement("a");
    gitLink.className = "plain-link";
    gitLink.href = repo.github;
    gitLink.target = "_blank";
    gitLink.rel = "noreferrer";
    gitLink.textContent = "GitHub";
    card.appendChild(gitLink);
    if (repo.vercel) {
      const vercelLink = document.createElement("a");
      vercelLink.className = "plain-link block-link";
      vercelLink.href = repo.vercel;
      vercelLink.target = "_blank";
      vercelLink.rel = "noreferrer";
      vercelLink.textContent = "Vercel";
      card.appendChild(vercelLink);
    }
    repoGrid.appendChild(card);
  });
  reposPanel.appendChild(repoGrid);
  content.appendChild(reposPanel);

  const commandGrid = document.createElement("div");
  commandGrid.className = "detail-grid";
  setup.commandGroups.forEach((group) => {
    const commandPanel = panel(group.title, group.kicker);
    commandPanel.appendChild(textEl("p", "muted", group.note));
    commandPanel.appendChild(renderCommandBlock(group.commands));
    commandGrid.appendChild(commandPanel);
  });
  content.appendChild(commandGrid);

  const readPanel = panel("最初に読む順番", "read order");
  readPanel.appendChild(noteEl("AI作業者が変わっても、同じ前提から始めるための入口です。"));
  readPanel.appendChild(renderPathList("Files", setup.readOrder));
  content.appendChild(readPanel);

  const terminalPanel = panel("Codexでターミナルを開く", "terminal");
  terminalPanel.appendChild(textEl("p", "muted", setup.terminal.lead));
  terminalPanel.appendChild(renderMiniList(setup.terminal.steps));
  terminalPanel.appendChild(renderCommandBlock(setup.terminal.fallbackCommands));
  content.appendChild(terminalPanel);

  const cautionPanel = panel("つまずきやすい点", "guardrails");
  cautionPanel.appendChild(renderMiniList(setup.cautions));
  content.appendChild(cautionPanel);
}

function renderSkill(content, skill) {
  const header = document.createElement("section");
  header.className = "intro";
  header.appendChild(textEl("p", "eyebrow", `${skill.step} / ${skill.skillName}`));
  header.appendChild(textEl("h2", "", skill.title));
  header.appendChild(textEl("p", "lead", skill.purpose));
  header.appendChild(
    renderTags([
      skill.status,
      skill.schedule,
      `automation: ${skill.automationId}`,
      skill.automationName,
    ]),
  );
  content.appendChild(header);

  content.appendChild(renderMeaningFlow(skill));
  content.appendChild(renderStats(skill.counts));
  content.appendChild(renderAccessGuide(skill));
  content.appendChild(renderDiagramPanels(skill.diagrams));

  const detailGrid = document.createElement("div");
  detailGrid.className = "detail-grid";
  const ioPanel = panel("入出力", "paths");
  ioPanel.appendChild(renderPathList("Input", skill.input));
  ioPanel.appendChild(renderPathList("Output", skill.output));
  detailGrid.appendChild(ioPanel);

  const boundaryPanel = panel("境界線", "safety");
  const list = document.createElement("ul");
  list.className = "clean-list";
  skill.boundaries.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  boundaryPanel.appendChild(list);
  detailGrid.appendChild(boundaryPanel);
  content.appendChild(detailGrid);

  const glossaryPanel = panel("用語の言い換え", "plain words");
  glossaryPanel.appendChild(renderGlossary(data.glossary));
  content.appendChild(glossaryPanel);

  const filesPanel = panel("関連ファイル", "local files");
  filesPanel.appendChild(renderPathList("Files", skill.files));
  content.appendChild(filesPanel);
}

function renderMetrics(content) {
  const header = document.createElement("section");
  header.className = "intro";
  header.appendChild(textEl("p", "eyebrow", "automation-run-metrics"));
  header.appendChild(textEl("h2", "", data.metrics.title));
  header.appendChild(textEl("p", "lead", data.metrics.lead));
  header.appendChild(
    renderTags([
      data.metrics.localLog,
      data.metrics.jsonlLog,
      data.metrics.recorder,
    ]),
  );
  content.appendChild(header);

  const metricsPanel = panel("計測フロー", "runtime");
  metricsPanel.appendChild(noteEl("各自動化の開始と終了を同じ形式で記録し、あとから遅さや失敗を比べます。"));
  metricsPanel.appendChild(renderMermaid(data.metrics.diagram));
  content.appendChild(metricsPanel);
}

function renderFuture(content) {
  const header = document.createElement("section");
  header.className = "intro";
  header.appendChild(textEl("p", "eyebrow", "repeatable pattern"));
  header.appendChild(textEl("h2", "", data.future.title));
  header.appendChild(textEl("p", "lead", data.future.lead));
  content.appendChild(header);

  const futurePanel = panel("追加フロー", "template");
  futurePanel.appendChild(noteEl("新しいスキルを増やす時の、読むもの・作るもの・確認するものの型です。"));
  futurePanel.appendChild(renderMermaid(data.future.diagram));
  content.appendChild(futurePanel);

  const checklist = panel("追加チェックリスト", "checklist");
  const list = document.createElement("ol");
  list.className = "clean-list numbered";
  data.future.checklist.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  checklist.appendChild(list);
  content.appendChild(checklist);
}

function renderContent() {
  const content = document.querySelector("#content");
  content.replaceChildren();

  if (state.activeView === "overview") {
    renderOverview(content);
  } else if (state.activeView === "setup-guide") {
    renderSetupGuide(content);
  } else if (state.activeView === "metrics") {
    renderMetrics(content);
  } else if (state.activeView === "future") {
    renderFuture(content);
  } else {
    const skill = data.skills.find((item) => item.id === state.activeView);
    renderSkill(content, skill);
  }

  if (window.mermaid) {
    window.mermaid.run({ querySelector: ".mermaid" }).catch((error) => {
      console.error("Mermaid render failed", error);
    });
  }
}

function renderNav() {
  const nav = document.querySelector("#viewNav");
  nav.replaceChildren();
  views.forEach((view) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = view.id === state.activeView ? "nav-button active" : "nav-button";
    button.dataset.viewId = view.id;
    button.appendChild(textEl("span", "nav-kicker", view.kicker));
    button.appendChild(textEl("span", "nav-label", view.label));
    nav.appendChild(button);
  });
}

function setActiveView(viewId, updateUrl = true) {
  if (!views.some((view) => view.id === viewId)) return;
  state.activeView = viewId;
  renderNav();
  renderContent();
  if (updateUrl) {
    history.replaceState(null, "", `#${viewId}`);
  }
}

document.querySelector("#viewNav").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-view-id]");
  if (!button) return;
  setActiveView(button.dataset.viewId);
});

window.addEventListener("hashchange", () => {
  setActiveView(window.location.hash.slice(1) || "overview", false);
});

renderNav();
renderContent();
