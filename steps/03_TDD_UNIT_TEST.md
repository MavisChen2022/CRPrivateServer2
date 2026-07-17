# Step 03：TDD Unit Test

## 主責與監督

- 主責：Dev
- 必要審查：QA
- 規則驗證：GamePM
- Gate Owner：StudioLead

## 目標

在實作前，以最小範圍的失敗測試鎖定已核准的業務規則與核心演算法。

## 固定循環

1. Red：先寫一個因缺少功能而失敗的測試。
2. Review：QA 確認測試能有效抓到錯誤，不是永遠成功。
3. Green：Dev 寫最少程式讓測試通過。
4. Refactor：清理重複與設計問題。
5. Regression：執行全部單元測試。

## 單元測試範圍

- Domain 規則。
- Application Service。
- Battle Engine 純運算。
- 代碼產生器、驗證器、狀態機、排序與錯誤映射。

單元測試不得使用真實 HTTP、SQLite 或 Redis；這些留給 Step 05。

## 好友代碼必要測試

- 沒有代碼時建立八碼代碼。
- 已有有效代碼時回傳原代碼。
- 回傳原代碼時不延長 TTL。
- 代碼碰撞時重新產生。
- 超過最大重試次數時回傳明確錯誤。
- 無效字元或長度遭拒。
- 玩家輸入自己的代碼遭拒。
- 代碼過期時回傳 CodeExpired。
- 已是好友、已有邀請、封鎖、額滿時遭拒。
- 好友 ID Low/High 正規化一致。
- 同一邀請重複接受時具有冪等行為。

## Battle Engine 必要測試

- 聖水不足時拒絕出牌。
- 卡牌不在手牌時拒絕。
- 非法部署座標遭拒。
- Sequence 重複時不重複執行。
- 單位移動、索敵、攻擊、死亡與勝負可重現。
- 相同 Seed 與指令產生相同結果。

## QA 審查

QA 必須確認：

- 測試在實作前確實會失敗。
- 測試名稱描述行為，不描述內部實作。
- 沒有只驗證 Mock 呼叫次數而忽略結果。
- 邊界、例外與並行情境已覆蓋。
- Trait 包含 Requirement ID。

## Gate：Implementation Ready

- SDD 已 APPROVED。
- 核心測試已先失敗並有證據。
- QA 已審查測試有效性。
- 測試對應 Requirement ID。
- 沒有未核准需求被偷偷加入。

## 產出

- `tests/*Tests` 測試檔。
- `specs/test-plans/UNIT-<requirement-id>.md`。
- Red 狀態測試證據。
- 更新追蹤矩陣。

## Agent 執行指令

```text
[Dev] 先提交失敗測試，不得同一輪直接宣告功能完成。
[QA] 檢查測試是否會在錯誤實作下失敗。
[GamePM] 只核對遊戲規則與驗收，不介入程式細節。
通過 Implementation Ready 後才進入 Step 04。
```
