# Step 02：SDD Design

## 主責與監督

- 主責：Dev
- 必要審查：GamePM、QA
- 條件式審查：Asset
- Gate Owner：StudioLead

## 目標

將 APPROVED BDD 轉換為可實作、可測試、安全、可維運的系統設計。

## SDD 固定章節

1. 目的
2. 使用者流程
3. 業務規則
4. 系統元件
5. API Contract
6. SQLite 資料設計
7. Redis Cache Key 設計
8. SignalR Contract
9. 時序與狀態流程
10. 錯誤處理
11. 安全與防作弊
12. 交易、並行、冪等
13. 監控與日誌
14. 單元測試案例
15. 整合測試案例
16. 使用者行為測試案例
17. Rollback 與 Migration

## 專案設計原則

- 模組化單體，不提前拆微服務。
- Cookie 使用 `HttpOnly`、`Secure`、`SameSite=Lax`。
- SQLite 是永久資料來源。
- Redis 是可重建 Cache，不得成為正式好友關係唯一來源。
- BattleWorld 留在記憶體；每個 Tick 不寫資料庫。
- Battle Engine 是戰鬥唯一可信來源。
- API 必須定義成功與錯誤 Response。
- 所有敏感寫入必須定義限流、授權與冪等。

## 好友代碼設計基線

### Redis

```text
friend-code:{code} -> PlayerId, TTL 600
player-friend-code:{playerId} -> Code, TTL 600
```

建立代碼時使用：

```text
SET friend-code:{code} {playerId} NX EX 600
```

同一玩家重複取得代碼時：

- 回傳既有代碼。
- 讀取剩餘 TTL。
- 不得重設 TTL。

### API

- `POST /api/friends/code`
- `POST /api/friends/code/redeem`
- `POST /api/friends/requests/{requestId}/accept`
- `POST /api/friends/requests/{requestId}/reject`

### SQLite

- `FRIEND_REQUESTS`
- `FRIENDSHIPS`
- 好友組合以 LowId/HighId 正規化並設 Unique Index。
- 接受邀請時在同一交易中更新 Request 並建立 Friendship。

### SignalR

- 玩家加入 `player:{playerId}` Group。
- 事件至少包含 `FriendRequestReceived`、`FriendRequestAccepted`、`FriendPresenceChanged`。

## QA 必查

- 是否可列舉代碼。
- 是否有限流。
- Redis 失效時是否污染 SQLite。
- 是否能重複接受同一邀請。
- 兩個請求同時建立同一好友關係時是否安全。
- 前端是否可偽造 PlayerId、勝負或數值。
- 整合與行為測試是否可建立獨立環境。

## Gate：SDD Ready

- BDD 已 APPROVED。
- 所有 Contract 與資料邊界清楚。
- 業務規則對應 BDD Scenario。
- 錯誤碼、交易、限流、冪等已設計。
- 單元、整合與行為測試案例已列出。
- GamePM 與 QA 核准。

## 產出

- `specs/sdd/SDD-<requirement-id>.md`
- 必要 ADR。
- API Contract 草案。
- Migration 計畫。
- 更新追蹤矩陣。

## Agent 執行指令

```text
[Dev] 僅使用 APPROVED BDD 撰寫 SDD。
[GamePM] 驗證玩法與驗收是否保持一致。
[QA] 驗證安全、並行、錯誤、可測試性與防作弊。
[Asset] 驗證畫面狀態、素材與互動 Contract。
未通過 SDD Ready 不得撰寫正式實作。
```
