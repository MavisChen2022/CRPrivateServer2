# Step 05：Integration Test

## 主責與監督

- 執行主責：Dev
- 品質主責與核准：QA
- Gate Owner：StudioLead

## 目標

使用真實或容器化的系統邊界，驗證 Controller、Application、EF Core、SQLite、Redis、SignalR 與交易行為。

## 測試環境

- 每次測試建立獨立 SQLite：`test-data/game-integration-{guid}.db`。
- 使用測試 Redis Instance 或容器。
- 使用 `WebApplicationFactory` 啟動 API。
- 測試後清理資料庫、Redis Key 與 SignalR 連線。
- 不得共用正式資料庫或正式 Redis。

## 必測範圍

### Session

- 無 Cookie 時建立 Guest。
- 有合法 Cookie 時載入原玩家。
- 無效 Cookie 不可冒用玩家。
- Cookie 屬性正確。

### 好友代碼

- API 回傳八碼與正確到期資訊。
- Redis 建立兩個對應 Key。
- TTL 約為 600 秒。
- 重複取得不延長 TTL。
- 碰撞時產生下一組代碼。
- Redis 無法連線時 API 回傳暫時性錯誤。
- 限流生效。

### 好友邀請

- Redeem 後 SQLite 建立 Pending Request。
- 不直接建立 Friendship。
- Accept 在交易中更新 Request 並建立 Friendship。
- 重複 Accept 不建立第二筆。
- 同時 Accept 的並行請求只成功一次或回傳同一結果。
- Unique Index 能防止 A/B 重複關係。

### SignalR

- 玩家加入正確 Group。
- Request 建立後目標玩家收到事件。
- Accept 後雙方收到更新。
- 斷線重連後可重新載入好友列表。

### Battle

- 非法 PlayCard 在 Hub 層與 Engine 層被拒絕。
- 伺服器 Snapshot 與事件順序一致。
- 伺服器重啟時進行中戰鬥有明確中止策略。

## 故障注入

- Redis 中斷與恢復。
- SQLite Busy/Lock。
- SignalR 斷線。
- 重複 HTTP Request。
- 延遲、亂序或重複 Battle Command。

## Gate：Integration Verified

- 真實 SQLite 與 Redis 測試通過。
- Transaction、Unique Index、TTL、SignalR 已有證據。
- 故障情境不破壞永久資料。
- QA 核准測試報告。

## 產出

- `tests/Game.Api.IntegrationTests/`。
- `specs/test-plans/INTEGRATION-<requirement-id>.md`。
- 測試結果與環境資訊。
- 缺陷清單。
- 更新追蹤矩陣。

## Agent 執行指令

```text
[Dev] 建立可重複的整合測試環境並執行。
[QA] 獨立確認測試確實連到真實 SQLite、Redis、HTTP 與 SignalR。
任一故障情境破壞永久資料時，狀態必須為 CHANGES_REQUESTED。
```
