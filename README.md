# 《孔乙己：這次本小姐可沒死！》作品網站（第一版）

## 本機預覽
解壓縮後直接用瀏覽器開啟 `index.html`。也可執行 `python3 -m http.server`，再開 http://localhost:8000 。

## 檔案
| 檔案 | 用途 |
|---|---|
| `js/content.js` | 全站分類文字 |
| `js/images.js` | 圖片索引 |
| `js/app.js` | 首頁版面、導覽、燈箱、轉場 |
| `css/tokens.css` | 顏色、字型、寬度、圓角、動畫速度 |
| `css/style.css` | 版面與元件樣式 |

## 替換文字
編輯 `js/content.js` 中各頁的 `body`。首頁文字在 `js/app.js` 的 `home()`。

## 加入 WebP
在 `js/images.js` 對應項目的 `url` 填入完整 `https://` 網址，或把圖片放進 `img/` 後填 `img/檔名.webp`。新增圖片時加一行；要顯示在角色或物品頁，於內文放 `pic('圖片id')`。網址中的原始檔名不需更改。

作者提供的 114 張圖已轉為 WebP 放在 `img/`（檔名為分類字母加原編號：A 孔乙己 01–65、B 酒店與居民 66–73、C 場景 74–88、D 物品 89–90、E 結局 91–100、F 地點人物 101–114），縮圖在 `img/thumb/`。地點與當地人物在 `js/content.js` 的 `PLACES`。

## 結局內容
`js/content.js` 的 `ENDINGS`，每筆有編號、名稱、簡介、數值門檻、條件、相關事件、CG。

## 修改導覽
`js/content.js` 的 `pages` 陣列：`title` 是名稱，`no` 是編號與排序依據（首頁固定排第一）。`id` 是網址錨點，被其他連結引用，改名時要一併搜尋。

## 部署
整個資料夾上傳到任一靜態網站空間即可。本版尚未部署。


