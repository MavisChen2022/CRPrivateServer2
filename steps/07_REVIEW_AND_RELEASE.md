# Step 07：Review and Release

## 主責與監督

- 主責：StudioLead
- 必要核准：GamePM、Dev、Asset、QA

## 目標

確認需求、設計、程式、測試、安全、效能、資料 Migration 與回復方案均有證據，再標記可發布。

## Release Gate

### GamePM

- BDD Scenario 均滿足。
- MVP 範圍沒有未核准增加或縮減。
- 數值與玩法符合核准版本。

### Dev

- SDD 與實作一致。
- SQLite Migration 可套用及回復。
- Redis Key、TTL、限流與失效策略正確。
- 部署變數與 Volume 設定完整。
- 沒有前端權威戰鬥邏輯。

### Asset

- UI 狀態完整。
- 原創素材與授權清楚。
- 桌面、手機及 Reduced Motion 可使用。
- 素材大小符合預算。

### QA

- 單元、整合與行為測試通過。
- 無阻擋級缺陷。
- 安全、防作弊、並行、重連與效能已驗證。
- 測試證據可追蹤。

### StudioLead

- Requirement → BDD → SDD → Code → Test → Review 關聯完整。
- 所有文件狀態合理。
- 發布與 Rollback 步驟完整。
- 版本與變更紀錄已建立。

## 必備發布檢查

- 備份 SQLite，使用安全備份方式，不直接複製正在寫入的檔案。
- SQLite Volume 持久化。
- Redis 可清空重建，不丟失正式好友關係。
- HTTPS 與 Secure Cookie。
- 祕密由環境變數或祕密管理提供。
- 日誌遮蔽 Session Token、Cookie 與敏感資料。
- 健康檢查涵蓋 API、SQLite 與 Redis。
- 有資料庫 Migration 失敗的 Rollback。
- 有前端舊版 Cache 更新策略。

## 狀態轉換

只有在所有必要核准完成後：

```text
IMPLEMENTED → VERIFIED → RELEASED
```

任一必要 Agent 拒絕：

```text
IN_REVIEW → CHANGES_REQUESTED
```

外部依賴無法使用：

```text
IN_REVIEW → BLOCKED
```

## 發布後

- 執行 Smoke Test。
- 監控錯誤率、Redis 連線、SQLite Busy、SignalR 斷線率及戰鬥 FPS。
- 發現重大問題立即執行 Rollback。
- 新缺陷建立新的 Requirement/Bug ID，不直接無紀錄熱修。

## 產出

- `specs/review-reports/RELEASE-<version>.md`。
- Release Notes。
- Migration 與 Rollback 記錄。
- 最終追蹤矩陣。

## Agent 執行指令

```text
[StudioLead] 收集四個專業 Agent 的獨立核准與證據。
任一 Gate 未通過，不得使用「大致完成」或「先上線再修」替代。
只有全部必要條件成立才可標記 RELEASED。
```
