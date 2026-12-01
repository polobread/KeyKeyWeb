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

好打注音的「省略聲調（實驗中）」預設關閉；開啟後可連續輸入讀音，亦保留聲調輸入。Android 安裝滿 30 天、iOS 首次使用滿 30 天後，尚未支持開發的使用者會看到「歡迎付費支持」提示；輸入功能仍可完整使用。一次性支持或恢復購買可移除提示。

## 圖片來源

桌面示範使用 macOS 1.5.1 截圖；聲調比較使用 Android 1.5.3 模擬器的實際操作畫面。截圖版本與商店目前提供的版本分開記錄，不以圖片版號推定發布狀態。Android 比較保留完整原圖，未後製組字、讀音或候選內容。

| 本站檔案 | 來源與用途 |
| --- | --- |
| `assets/images/macos-candidates-v1.5.1.png` | 原專案 `docs/images/keykey-macos-v151-smart-mandarin-candidates.png`；macOS 1.5.1 句中選字 |
| `assets/images/android-traditional-v1.5.3.png` | Android 1.5.3 模擬器實際操作；傳統注音逐字輸入與選字 |
| `assets/images/android-smart-tones-v1.5.3.png` | Android 1.5.3 模擬器實際操作；好打注音未開啟省略聲調 |
| `assets/images/android-smart-omit-tones-v1.5.3.png` | Android 1.5.3 模擬器實際操作；好打注音開啟省略聲調（實驗中） |
| `assets/images/keykey-icon.png` | 原專案 `Source/Loaders/iOS-Keyboard/ContainerApp/Assets.xcassets/AppIcon.appiconset/AppIcon.png`（1024 × 1024） |

三張 Android 示範使用同一句「請假要去哪裡玩呢去海邊」，分別比較傳統注音、好打注音未開啟省略聲調、好打注音開啟省略聲調（實驗中）。

拍攝來源為 KeyKey 提交 `efa6ea075b26acad8ef883ff2e6a99bab2580d2d` 建置的 Android 1.5.3（versionCode `1005003`），以 `assembleDebug` 建置，使用 Pixel 9 Pro XL 模擬器／Android API 37、觸控鍵盤、無外接鍵盤。三張完整截圖皆為 1344 × 2992，拍攝於最後確認前；計次已包含隨後 1 次 Enter 確認。這是本機來源建置的實拍，不代表商店已上架 1.5.3。

## 本句操作動作比較

每組開始前皆清空學習資料，從空白欄位輸入到 App 完整確認「請假要去哪裡玩呢去海邊」，最後文字均與示範句一致。

| 輸入方式 | 注音按鍵 | 選字修正 | 確認 | 合計 |
| --- | ---: | ---: | ---: | ---: |
| 傳統注音 | 36 | 4 | 1 | 41 |
| 好打注音，未開省略聲調 | 36 | 2 | 1 | 39 |
| 好打注音，開啟省略聲調 | 25 | 2 | 1 | 28 |

傳統注音直接改選「假、哪、裡、玩」各一次；首選可隨後續輸入自動確認，沒有刻意逐字多按確認。兩組好打注音的 2 次選字修正，皆為點字開候選 1 次、選「玩」1 次。三組皆無翻頁。

本句好打注音未開省略比傳統少 2 次；開啟省略比傳統少 13 次，比未開省略少 11 次。此為同一句在這次設定與操作下的實測結果，不是理論最低動作數，也不代表所有句子均能節省相同次數。

使用產品圖示與名稱不表示軟體授權授予商標、品牌或背書權利。軟體與資料的授權範圍請參閱[原專案授權說明](https://github.com/polobread/KeyKey/blob/master/LICENSING.md)。琦琦輸入法不是 Yahoo 官方產品，與 Yahoo 無隸屬關係。
