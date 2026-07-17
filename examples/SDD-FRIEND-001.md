# SDD-FRIEND-001：好友代碼與好友邀請

- Requirement：FEATURE-FRIEND-001
- 狀態：DRAFT

## 1. 目的

提供十分鐘有效的 Redis 好友代碼，讓另一位玩家找到目標並建立 SQLite 好友邀請；接受後才建立正式 Friendship。

## 2. Redis

```text
friend-code:{code} -> PlayerId, TTL 600
player-friend-code:{playerId} -> Code, TTL 600
```

建立使用 `SET NX EX 600`。已有有效代碼時回傳原代碼與剩餘 TTL，不更新 TTL。

## 3. API

- `POST /api/friends/code`
- `POST /api/friends/code/redeem`
- `POST /api/friends/requests/{id}/accept`
- `POST /api/friends/requests/{id}/reject`

## 4. SQLite

- Redeem：建立 `FRIEND_REQUESTS` Pending。
- Accept：同一 Transaction 更新 Request 並建立 `FRIENDSHIPS`。
- Friendship 使用 LowId/HighId Unique Index。

## 5. 錯誤

- `CodeExpired`
- `CannotAddSelf`
- `AlreadyFriends`
- `RequestAlreadyPending`
- `PlayerBlocked`
- `FriendLimitReached`
- `FriendCodeServiceUnavailable`

## 6. 安全

- Session Cookie 驗證。
- 產生與兌換 API 限流。
- 代碼不可包含 PlayerId。
- 接受邀請具冪等性。

## 7. SignalR

- `FriendRequestReceived`
- `FriendRequestAccepted`
- Group：`player:{playerId}`
