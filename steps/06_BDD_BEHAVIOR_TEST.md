# Step 06：BDD Behavior Test

## 主責與監督

- 主責：QA
- 玩法驗收：GamePM
- 技術支援：Dev
- UI 驗收：Asset
- Gate Owner：StudioLead

## 目標

使用 Playwright 模擬真實玩家操作網頁，證明已核准 BDD Scenario 從瀏覽器到後端完整成立。

## 測試原則

- 不直接呼叫 Domain Service 代替玩家操作。
- 透過頁面、HTTP 與 SignalR 完成流程。
- 多玩家使用不同 Browser Context。
- 測試名稱與 Scenario 保持一對一追蹤。
- 關鍵 UI 使用 Role、Label 與 `data-testid`。

## 啟動流程

1. 啟動測試 Redis。
2. 建立空白 SQLite。
3. 啟動 ASP.NET Core API。
4. 啟動 React/Phaser 前端。
5. 開啟獨立 Browser Context。
6. 執行 Gherkin 對應 Scenario。
7. 保存 Screenshot、Trace、Console 與 Network 證據。

## 必測完整流程

### 打開網頁即可玩

- 新 Browser Context 開啟首頁。
- 自動取得訪客暱稱。
- 顯示開始對戰。
- 重新整理後仍為同一玩家。

### 兩人透過代碼成為好友

1. 玩家 A 與玩家 B 分別開啟網站。
2. A 產生好友代碼。
3. B 輸入 A 的代碼。
4. A 收到即時好友邀請。
5. A 接受邀請。
6. A 與 B 好友列表都顯示對方。
7. 重新整理後好友關係仍存在。

### 錯誤流程

- B 輸入自己的代碼。
- 輸入過期代碼。
- 重複送出邀請。
- 已是好友再次輸入。
- Redis 中斷時看到可理解錯誤，永久好友資料不受影響。
- SignalR 斷線後重新連線並同步。

### 友誼戰

- A 邀請在線好友 B。
- B 接受後雙方進入同一 BattleRoom。
- 戰鬥結果不影響獎盃。
- 重連後能繼續或取得明確結果。

## 效能與裝置

- 桌面 Chrome。
- 至少一種手機 viewport。
- 戰鬥目標 FPS 與可接受下限由 SDD 定義。
- 檢查長時間戰鬥後記憶體是否持續成長。
- Reduced Motion 下功能仍可使用。

## Gate：Behavior Verified

- 每個必要 BDD Scenario 有 Playwright 證據。
- GamePM 核准玩家行為。
- Asset 核准 UI 狀態。
- QA 沒有未關閉的阻擋缺陷。
- 技術實作細節不得取代玩家可見驗收。

## 產出

- `tests/Game.BehaviorTests/`。
- `specs/test-plans/BEHAVIOR-<requirement-id>.md`。
- Trace、Screenshot、影片或測試報告。
- 更新追蹤矩陣。

## Agent 執行指令

```text
[QA] 以 Playwright 執行已核准 BDD，不得直接跳過 UI。
[GamePM] 核對玩家看到的結果與 Feature 一致。
[Asset] 核對畫面狀態與可用性。
[Dev] 只修復缺陷，不得單方面修改驗收條件。
```
