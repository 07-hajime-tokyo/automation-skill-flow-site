# Automation Skill Flow Site

Codex/Claude Code向けスキルや自動化の流れを、非エンジニアにも見える形で整理する静的サイトです。

公開URL:

- https://automation-skill-flow-site.vercel.app/
- https://automation-skill-flow-site.vercel.app/?v=meaning#business-message-check
- https://automation-skill-flow-site.vercel.app/#setup-guide

## 方針

- GitHubを正本、Vercelを閲覧場所として扱う。
- 図解は、処理順だけでなく「何を見ているか」「何を判断するか」「何を残すか」「何をしないか」が分かるようにする。
- 他PCでの環境共有、GitHub clone、Codexターミナル、Vercel公開手順も同じサイトで確認できるようにする。
- 白地、オレンジの大きな帯、薄いグレーの区画、小さな箱、太めの矢印を基本テイストにする。
- 非エンジニア向けに、専門語には短い言い換えや補足を添える。

## 使い方

```bash
npm start
```

## 公開

```bash
git status -sb
git add .
git commit -m "Update automation skill flow site"
git push
vercel --prod --yes
```

Vercelプロジェクト名は`automation-skill-flow-site`です。
