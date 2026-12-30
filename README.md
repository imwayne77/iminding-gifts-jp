# 獻烘焙｜蛋捲與千層捲捲酥禮盒介紹

中文、日文、英文三語的手機介紹網頁。純 HTML／CSS／JS，不需要安裝或編譯，放上任何靜態空間（例如 GitHub Pages）就能用。

## 檔案

| 檔案 | 內容 |
| --- | --- |
| `js/data.js` | **所有文字、價格、獎項、門市**，平常只要改這個檔 |
| `js/app.js` | 畫面組成、語言切換、提袋切換、商品詳細視窗 |
| `css/style.css` | 顏色與版面 |
| `images/` | 圖片（取自獻烘焙官網，已壓縮成 WebP） |

## 常見修改

- **改價格**：在 `js/data.js` 找到該商品，改 `price`。
- **改文字**：每段文字都是 `{ zh: '中文', ja: '日文', en: '英文' }`，三個語言一起改。
- **換照片**：用同檔名覆蓋 `images/` 裡的圖。
- **門市順序**：`STORES` 由上到下就是網頁上的順序。
- **肉製品入境提醒**：文字在 `MEAT`，要出現提醒的商品或禮盒組合加上 `meat: MEAT`。

## 各語言直接連結

網址後面加上參數會跳過歡迎頁，適合做成不同語言的 QR code：

- 中文 `?lang=zh`
- 日文 `?lang=ja`
- 英文 `?lang=en`

## 上線網址

GitHub Pages：<https://imwayne77.github.io/iminding-gifts-jp/>（Settings → Pages → `main` / `(root)`）。推上 `main` 後幾分鐘會自動更新。

改用其他網址時，`index.html` 裡 `og:url` 和 `og:image` 的網址也要一起改，分享到 LINE、Facebook 的預覽圖才會出現。

## 在電腦上預覽

```bash
python3 -m http.server 8000
```

再開啟 <http://localhost:8000>。

## 資料來源

商品內容、價格、獎項與門市資料依 2026 年 12 月的官網 <https://www.i-minding.com.tw>。官網更新後，請同步修改 `js/data.js`。

經典獻禮盒的兩張提袋對照圖，是用官網照片對齊合成的。
