# Royale Web Game Multi-Agent DevKit

這是一套供「打開網頁即可遊玩」的原創即時卡牌塔防遊戲使用的多 Agent 開發規格包。

> 專案可參考同類型即時卡牌塔防玩法，但不得直接使用第三方遊戲的商標、圖像、音效、原始碼、私有通訊協定或受保護素材。

## 開發方法

固定流程：

1. BDD Requirement
2. SDD Design
3. TDD Unit Test
4. Implementation
5. Integration Test
6. BDD Behavior Test
7. Review and Release

每一階段都有專用 Markdown 指令，位於 `steps/`。

## 多 Agent 組成

- `StudioLead`：流程協調、建立 Requirement ID、控制 Gate、裁決衝突。
- `GamePM`：玩法、數值、BDD、驗收標準。
- `Dev`：SDD、前後端、Battle Engine、SQLite、Redis、SignalR、測試與部署。
- `Asset`：UI/UX、SVG、CSS 動效、Sprite、視覺規格。
- `QA`：規格審查、Debug、測試、效能、防作弊與發布品質。

角色詳細規則位於 `agents/`。

## 專案技術

| 項目 | 技術 |
|---|---|
| 網頁 UI | React + TypeScript |
| 戰鬥畫面 | Phaser |
| 即時前端通訊 | SignalR Client |
| 後端 | ASP.NET Core Web API |
| 即時戰鬥 | ASP.NET Core SignalR |
| 戰鬥核心 | 純 C# Battle Engine |
| 永久資料 | SQLite |
| Cache | Redis |
| ORM | Entity Framework Core |
| 單元測試 | xUnit |
| API 整合測試 | WebApplicationFactory |
| 瀏覽器行為測試 | Playwright |
| BDD 腳本 | Gherkin |
| 部署 | ASP.NET Core + Redis + SQLite Volume |

## 建議使用順序

1. 將 `00_STUDIO_BOOTSTRAP.md` 設為專案 Agent 的總指令。
2. 新需求先套用 `steps/01_BDD_REQUIREMENT.md`。
3. Gate 通過後依序使用後續步驟文件。
4. 使用 `templates/` 建立正式產出。
5. 使用 `TRACEABILITY_MATRIX.md` 追蹤需求、設計、程式與測試。

## 第一條建議垂直功能

`FEATURE-FRIEND-001`：

- 玩家打開網站，自動建立訪客 Session。
- 玩家 A 產生 Redis 好友代碼。
- 玩家 B 輸入代碼並送出邀請。
- 玩家 A 接受邀請。
- 正式好友關係寫入 SQLite。
- 雙方好友列表透過 SignalR 即時更新。

範例文件位於 `examples/`。
