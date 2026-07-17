# UNIT-FRIEND-001：好友代碼單元測試清單

| Test ID | 測試 |
|---|---|
| UT-FC-001 | 沒有代碼時建立八碼代碼 |
| UT-FC-002 | 已有代碼時回傳原代碼 |
| UT-FC-003 | 回傳原代碼時不延長 TTL |
| UT-FC-004 | 代碼碰撞時重試 |
| UT-FC-005 | 代碼過期時回傳 CodeExpired |
| UT-FR-001 | 玩家不能加入自己 |
| UT-FR-002 | 已是好友時拒絕邀請 |
| UT-FR-003 | 已有 Pending 邀請時維持冪等 |
| UT-FR-004 | LowId/HighId 正規化一致 |
| UT-FR-005 | 重複接受同一邀請不建立第二筆好友關係 |

QA 必須先看到 Red 證據，再允許 Dev 實作。
