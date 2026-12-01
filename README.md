# 琦琦輸入法網站

採用「清爽產品型」設計的繁體中文靜態介紹網站，以產品特色、輸入方式、六平台下載、安裝指南與常見問題，協助第一次使用琦琦的人開始打字。

使用原生 HTML5、CSS 與少量 JavaScript，沒有建置步驟或套件依賴。本次在指定目錄進行本機開發，未建立 Sites 遠端專案或部署。

## 本機預覽

在本目錄啟動靜態伺服器：

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

開啟 [本機預覽](http://127.0.0.1:8765)，以 `Ctrl+C` 停止。也可直接在瀏覽器開啟 `index.html`。

## 檔案結構

```text
index.html          頁面內容、官方下載與指南連結
assets/site.css     版面、響應式樣式與視覺設計
assets/site.js      段落的一次性入場效果
assets/images/      產品圖示與操作截圖
```

頁面預設顯示全部內容，停用 JavaScript 仍可閱讀與開啟連結。入場效果以 IntersectionObserver 和 Web Animations API 實作；使用者偏好減少動態效果時略過，沒有相關 API 的瀏覽器亦顯示完整內容。

## 下載與內容維護

桌面下載連至官方 GitHub 的最新正式發布頁，手機下載連至 App Store／Google Play；FreeBSD 依官方 ports／pkg 流程安裝。下載頁與商店實際提供的版本才是可下載版本，不以原始碼版號推定已發布。

更新支援範圍、安裝方式或功能描述時，請核對[琦琦原始碼儲存庫](https://github.com/polobread/KeyKey)的 README、各平台安裝指南與 CHANGELOG。iOS 外接鍵盤功能限琦琦 App 內的實體鍵盤編輯器；各平台介面與功能可能不同。

## 圖片來源

操作截圖保留原始 1.5.1 版本標示，不代表最新發行版畫面。以下來源均位於 `polobread/KeyKey` 儲存庫：

| 本站檔案 | 原始檔案 |
| --- | --- |
| `assets/images/macos-candidates-v1.5.1.png` | `docs/images/keykey-macos-v151-smart-mandarin-candidates.png` |
| `assets/images/ios-candidates-v1.5.1.png` | `docs/images/keykey-ios-v151-middle-candidate-iphone17pro-simulator.png` |
| `assets/images/android-candidates-v1.5.1.png` | `docs/images/keykey-android-v151-and06a-middle-candidate-pixel9proxl-simulator.png` |
| `assets/images/keykey-icon.png` | `Source/Loaders/iOS-Keyboard/ContainerApp/Assets.xcassets/AppIcon.appiconset/AppIcon.png`（1024 × 1024） |

使用產品圖示與名稱不表示軟體授權授予商標、品牌或背書權利。軟體與資料的授權範圍請參閱[原專案授權說明](https://github.com/polobread/KeyKey/blob/master/LICENSING.md)。琦琦輸入法不是 Yahoo 官方產品，與 Yahoo 無隸屬關係。
