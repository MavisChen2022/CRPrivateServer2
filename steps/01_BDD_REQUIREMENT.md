# Step 01：BDD Requirement

## 主責與監督

- 主責：GamePM
- 必要審查：Dev、QA
- 條件式審查：Asset（涉及 UI、動畫、提示或互動）
- Gate Owner：StudioLead

## 目標

把需求轉換為玩家可觀察、可驗收、與技術實作無關的 Gherkin 行為規格。

## 輸入

- 使用者需求。
- `00_PROJECT_BLUEPRINT.md`。
- 既有已核准 Feature。
- 適用的 ADR 與遊戲規則。

## 執行步驟

1. StudioLead 建立 Requirement ID。
2. GamePM 定義 Persona、目標與價值。
3. 寫出正常流程。
4. 寫出錯誤流程。
5. 寫出邊界、重複操作、斷線與並行情境。
6. 定義玩家看得到的驗收結果。
7. Dev 審查技術可行性，但不得把技術細節塞進 BDD。
8. QA 審查可測試性與遺漏情境。
9. Asset 審查 UI 狀態是否足以表達結果。
10. StudioLead 只在必要審查完成後將狀態改為 APPROVED。

## 專案強制情境

### 訪客 Session

- 第一次開啟網站，自動建立訪客玩家。
- 重新整理後仍載入同一玩家。
- Cookie 無效或過期時安全建立新 Session。
- 不得因使用者修改前端資料而冒用他人身分。

### 好友代碼

- 產生八碼代碼。
- 十分鐘後失效。
- 未到期再次取得時回傳原代碼，且不延長 TTL。
- 玩家不得兌換自己的代碼。
- 過期、無效、已是好友、已有邀請、封鎖、好友額滿時有明確結果。
- 成功兌換只建立好友邀請，不直接成為好友。

### 戰鬥

- 前端提交出牌操作。
- 伺服器驗證聖水、手牌、座標與時序。
- 玩家看到伺服器決定的戰鬥結果。
- 斷線後在允許期間內重連並取得完整 Snapshot。

## Gate：BDD Ready

必須具備：

- Requirement ID。
- 正常、失敗、邊界情境。
- 可觀察結果。
- 明確驗收標準。
- 沒有技術實作細節。
- Dev 與 QA 審查結果。

## 退回條件

- 使用「系統正常處理」等不可驗證描述。
- 沒有錯誤或邊界流程。
- 一個 Scenario 同時混入多個無關目標。
- 直接指定資料表、Redis Key 或類別名稱。

## 產出

- `specs/features/<feature-name>.feature`
- `specs/requirements/<requirement-id>.md`
- 更新追蹤矩陣。

## Agent 執行指令

```text
[StudioLead] 建立 Requirement ID 並啟動 [GamePM]。
[GamePM] 依本文件撰寫 BDD，狀態設為 IN_REVIEW。
[Dev] 只審查可行性與矛盾。
[QA] 審查可測試性、錯誤、並行、斷線及安全情境。
[Asset] 涉及畫面時審查 UI 狀態。
未取得必要審查不得進入 Step 02。
```
