# 專案藍圖：Web 即時卡牌塔防遊戲

## 1. 高階架構

```text
瀏覽器
  ├─ React：首頁、好友、牌組、戰績
  └─ Phaser：即時戰鬥
       ├─ HTTP API
       └─ SignalR WebSocket
              ↓
       ASP.NET Core Server
       ├─ 訪客身分
       ├─ 玩家資料
       ├─ 好友系統
       ├─ 配對系統
       ├─ 戰鬥房間
       ├─ Battle Engine
       └─ 管理後台
          ├─ SQLite：永久資料
          └─ Redis：暫時資料
```

## 2. 建議專案目錄

```text
RoyaleWebGame
├─ src
│  ├─ Game.Api
│  ├─ Game.Application
│  ├─ Game.Domain
│  ├─ Game.Infrastructure
│  ├─ Game.BattleEngine
│  └─ Game.Web
├─ tests
│  ├─ Game.Domain.Tests
│  ├─ Game.Application.Tests
│  ├─ Game.BattleEngine.Tests
│  ├─ Game.Infrastructure.Tests
│  ├─ Game.Api.IntegrationTests
│  └─ Game.BehaviorTests
├─ specs
│  ├─ requirements
│  ├─ features
│  ├─ sdd
│  ├─ test-plans
│  ├─ review-reports
│  └─ adr
├─ agents
├─ deployment
└─ data
   └─ royale.db
```

## 3. 後端模組

- Session：建立訪客、取得目前玩家、綁定正式帳號。
- Player：暱稱、等級、獎盃及個人資料。
- Friends：好友代碼、邀請、列表、在線、刪除、封鎖。
- Decks：卡牌收藏、牌組編輯、八張牌驗證。
- Matchmaking：加入、取消及建立 BattleRoom。
- FriendlyBattle：邀請、接受與無獎盃對戰。
- Battle：出牌、移動、攻擊、聖水、重連與勝負。

## 4. 第一版 API

### Session

- `GET /api/session`
- `POST /api/session/guest`
- `POST /api/session/link`

### Player

- `GET /api/player/me`
- `PATCH /api/player/me/display-name`

### Friends

- `GET /api/friends`
- `POST /api/friends/code`
- `POST /api/friends/code/redeem`
- `GET /api/friends/requests`
- `POST /api/friends/requests/{id}/accept`
- `POST /api/friends/requests/{id}/reject`
- `DELETE /api/friends/{playerId}`

### Friendly Battle

- `POST /api/friendly-battles/invitations`
- `POST /api/friendly-battles/invitations/{id}/accept`
- `POST /api/friendly-battles/invitations/{id}/reject`

### Matchmaking

- `POST /api/matchmaking`
- `DELETE /api/matchmaking`

### SignalR Battle Commands

- `JoinBattle`
- `PlayerReady`
- `PlayCard`
- `SendEmote`
- `Surrender`
- `ReconnectBattle`

### SignalR Social Events

- `FriendRequestReceived`
- `FriendRequestAccepted`
- `FriendRemoved`
- `FriendPresenceChanged`
- `FriendlyBattleInvited`
- `FriendlyBattleCancelled`
- `FriendlyBattleStarted`

## 5. SQLite 好友資料表

```sql
CREATE TABLE FRIEND_REQUESTS
(
    REQUEST_ID TEXT NOT NULL PRIMARY KEY,
    SENDER_PLAYER_ID TEXT NOT NULL,
    RECEIVER_PLAYER_ID TEXT NOT NULL,
    STATUS INTEGER NOT NULL,
    CREATED_AT TEXT NOT NULL,
    RESPONDED_AT TEXT,
    FOREIGN KEY (SENDER_PLAYER_ID) REFERENCES PLAYER_PROFILES (PLAYER_ID),
    FOREIGN KEY (RECEIVER_PLAYER_ID) REFERENCES PLAYER_PROFILES (PLAYER_ID)
);

CREATE INDEX IX_FRIEND_REQUESTS_RECEIVER
ON FRIEND_REQUESTS (RECEIVER_PLAYER_ID, STATUS, CREATED_AT);

CREATE TABLE FRIENDSHIPS
(
    FRIENDSHIP_ID TEXT NOT NULL PRIMARY KEY,
    PLAYER_LOW_ID TEXT NOT NULL,
    PLAYER_HIGH_ID TEXT NOT NULL,
    CREATED_AT TEXT NOT NULL,
    FOREIGN KEY (PLAYER_LOW_ID) REFERENCES PLAYER_PROFILES (PLAYER_ID),
    FOREIGN KEY (PLAYER_HIGH_ID) REFERENCES PLAYER_PROFILES (PLAYER_ID)
);

CREATE UNIQUE INDEX UX_FRIENDSHIPS_PLAYERS
ON FRIENDSHIPS (PLAYER_LOW_ID, PLAYER_HIGH_ID);
```

好友 ID 寫入前必須排序為 `PLAYER_LOW_ID` 與 `PLAYER_HIGH_ID`，避免 A→B 與 B→A 重複。

## 6. Redis Keys

| Key | Value | TTL | 用途 |
|---|---|---:|---|
| `friend-code:{code}` | PlayerId | 600 秒 | 代碼查玩家 |
| `player-friend-code:{playerId}` | Code | 600 秒 | 玩家查現有代碼 |
| `presence:{playerId}` | JSON | 60～90 秒 | 在線狀態 |
| `matchmaking:{region}` | Queue/Sorted Set | 規則決定 | 配對 |
| `idempotency:{operation}:{id}` | Result/Lock | 短期 | 防重複操作 |

## 7. MVP Sprint

1. 訪客開網頁即可遊玩。
2. 好友代碼。
3. 好友邀請與好友關係。
4. 可操作的單機 BattleWorld。
5. 一般線上對戰。
6. 好友對戰。

## 8. 完成定義

- BDD 已核准。
- SDD 已核准。
- 單元測試、API 整合測試、行為測試通過。
- SQLite Migration 已建立。
- Redis 失效不破壞永久資料。
- 敏感 API 有授權、限流及冪等策略。
- 戰鬥結果由伺服器決定。
- Requirement ID 可追蹤至設計、程式、測試與審查報告。
