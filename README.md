# Pest Killer CRM 柔和深色

配合 Night Eye 深色模式使用嘅 CRM（pestskillerhk.app）配色修正。

- `pk-soft-dark.css`：實際 CSS。改色只改呢個檔，第一行要保留 `/* pk-soft-dark vX.Y */` 標記。
- `pk-crm-dark.user.js`：Tampermonkey 載入器。開頁先套用本機副本，再喺背景每 10 分鐘最多檢查一次 GitHub 新版；Tampermonkey 選單有「立即更新 CSS」。

安裝：用 Chrome 打開
https://raw.githubusercontent.com/Austinchui1122/monkey-crm-userstyle/main/pk-crm-dark.user.js
Tampermonkey 會彈出安裝頁。

規則：唔可以改動預約最左邊嘅色條（`.fc-daygrid-dot-event .w-2.h-5`、`.fc-daygrid-block-event` 嘅 inline 顏色）。
