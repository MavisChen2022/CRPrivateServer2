# Step 04：Implementation

## 主責與監督

- 主責：Dev
- UI/素材協作：Asset
- 必要審查：QA
- 玩法驗證：GamePM
- Gate Owner：StudioLead

## 目標

以最少且可維護的程式，使 Step 03 已核准的測試通過，並保持 SDD 的系統邊界。

## 實作順序

1. Domain 與 Contract。
2. Application Service。
3. Infrastructure Adapter：SQLite、Redis、SignalR。
4. API Endpoint。
5. React UI 與 Phaser 顯示。
6. 錯誤處理、日誌、限流與安全。
7. 重構。
8. 全部單元測試。

## 強制架構邊界

- React/Phaser 不得直接寫 SQLite 或 Redis。
- API Controller 不得包含核心戰鬥運算。
- Battle Engine 不得依賴 SignalR 或 EF Core。
- Redis Cache 失效不得破壞正式好友關係。
- Session 身分只能由後端驗證 Cookie 取得。
- 玩家送出的 PlayerId、血量、傷害、聖水、位置與勝負皆不可信。

## 好友功能實作要求

- `IFriendCodeService.GetOrCreateAsync`。
- 代碼碰撞使用原子 `SET NX EX`。
- 取得現有代碼時回傳剩餘 TTL，不重設 TTL。
- Redeem 只建立 `FRIEND_REQUESTS`。
- Accept 使用 SQLite Transaction。
- Friendship 建立依 LowId/HighId Unique Index 防重複。
- 成功寫入後才推送 SignalR 通知。
- Redis 不可用時回傳可辨識的暫時性錯誤，不得建立錯誤永久資料。

## 訪客 Session 實作要求

- `GET /api/session` 可在無 Session 時建立 Guest。
- Cookie：`royale_session`、HttpOnly、Secure、SameSite=Lax。
- 資料庫保存雜湊或不可猜測的 Session Token 對應。
- 不將 PlayerId 當唯一驗證憑證。
- 畫面提示訪客清除資料可能失去存取。

## Asset 與 UI 要求

- 重要元件有可存取名稱及 `data-testid`。
- 提供 Loading、成功、空狀態、錯誤、過期、斷線與重連狀態。
- 動畫應提供降級或 Reduced Motion。
- 圖片與 Sprite 大小需有預算。

## Dev 自查

- 無 TODO 取代正式驗證。
- 無跳過測試。
- 無硬編碼祕密。
- Migration 可重複套用。
- API 錯誤格式一致。
- 日誌不含 Session Token 或敏感資料。

## Gate：Implementation Complete

- 所有單元測試通過。
- 程式與 SDD 一致。
- QA 完成靜態審查。
- GamePM 沒有發現玩法偏差。
- Asset 完成 UI 一致性審查。
- 尚未宣告 VERIFIED；必須進入整合與行為測試。

## 產出

- `src/` 程式。
- Migration。
- `IMPLEMENTATION-<requirement-id>.md`。
- 單元測試結果。
- 更新追蹤矩陣。

## Agent 執行指令

```text
[Dev] 僅實作 APPROVED SDD 與已審查測試所需功能。
[QA] 檢查權限、輸入驗證、防作弊、錯誤與測試跳過情形。
[GamePM] 驗證功能沒有偏離玩家行為。
[Asset] 驗證 UI 狀態、效能預算與可測試定位。
```
