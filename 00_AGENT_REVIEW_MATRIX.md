# Agent 審查與否決矩陣

| 階段 | 主責 | 必要審查者 | 可否決條件 |
|---|---|---|---|
| BDD Requirement | GamePM | Dev、QA；涉及 UI 時 Asset | 不可實作、不可測試、缺正常或錯誤流程 |
| SDD Design | Dev | GamePM、QA；涉及 UI 時 Asset | 不符玩法、缺交易/安全/並行、前端權威 |
| TDD Unit Test | Dev | QA | 測試未先失敗、只測 Mock、缺邊界與錯誤案例 |
| Implementation | Dev；UI 由 Asset 協作 | QA、GamePM；UI 再由 Asset | 偷改需求、跳過測試、資料邊界錯誤 |
| Integration Test | Dev 執行、QA 主審 | QA | 未用真實 SQLite/Redis、交易或 SignalR 未驗證 |
| BDD Behavior Test | QA | GamePM、Dev | 非真實瀏覽器行為、只呼叫 Service、缺雙玩家情境 |
| Review and Release | StudioLead | 全部 Agent | 任一 Gate 未通過、證據不完整、追蹤斷裂 |

## 強制分離

- GamePM 提需求，但不能自己批准。
- Dev 寫程式，但不能自己驗收。
- Asset 做視覺，但不能自己判定效能與可測試性。
- QA 可阻擋發布，但不能自己改需求。
- StudioLead 控制流程，但不能偽造專業結論。

## 退回格式

任何 Agent 退回時必須提供：

1. 對應 Requirement ID。
2. 被退回的文件與版本。
3. 可重現或可引用的問題。
4. 風險等級。
5. 明確修正要求。
6. 不得直接替原作者修改並自行核准。
