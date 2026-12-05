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
index.html          產品首頁、官方下載與指南連結
advanced.html       進階功能、詞庫與注音鍵位說明
faq.html            獨立的常見問題與支持開發說明
about.html          站內開發初衷與專案故事
assets/advanced.css  進階資訊頁版面
assets/site.css     版面、響應式樣式與視覺設計
assets/site.js      段落的一次性入場效果
assets/images/      產品圖示與操作截圖
```

頁面預設顯示全部內容，停用 JavaScript 仍可閱讀與開啟連結。入場效果以 IntersectionObserver 和 Web Animations API 實作；使用者偏好減少動態效果時略過，沒有相關 API 的瀏覽器亦顯示完整內容。

## 下載與內容維護

桌面下載連至官方 GitHub 的最新正式發布頁，手機下載連至 App Store／Google Play；FreeBSD 依官方 ports／pkg 流程安裝。下載頁與商店實際提供的版本才是可下載版本，不以原始碼版號推定已發布。

更新支援範圍、安裝方式或功能描述時，請核對[琦琦原始碼儲存庫](https://github.com/polobread/KeyKey)的 README、各平台安裝指南與 CHANGELOG。iOS 外接鍵盤功能限琦琦 App 內的實體鍵盤編輯器；各平台介面與功能可能不同。

好打注音的「省略聲調（實驗中）」預設關閉；開啟後可連續輸入讀音，亦保留聲調輸入。Android 安裝滿 30 天、iOS 首次使用滿 30 天後，尚未支持開發的使用者會看到「歡迎付費支持」提示；輸入功能仍可完整使用。一次性支持或恢復購買可移除提示。

FAQ 另說明一次性支持的用意：分擔 Apple Developer 年費，協助琦琦持續在 App Store 上架。

倉頡提前選字需搭配「即時候選」與「未打完也能選字」；桌面版兩項預設關閉。示範以「喬」的完整字根「竹大口月口」（HKRBR）為例，輸入「竹大」（HK）即可從候選選取，實際候選編號依字型、字集與設定而異。設定入口及各平台預設值以原專案指南為準。

Windows 入門段落以熟悉微軟注音／新注音的使用者為對象，區分「ㄅ／英」中英狀態與「半／全」字寬狀態，再介紹傳統注音、啟動模式、Caps Lock 與數字鍵盤選字。Caps Lock 選項預設開啟；圖片勾選狀態是使用者個人設定。數字鍵盤選字需開啟選項與 Num Lock，且候選窗已顯示；好打注音另需使用 12345678 選字按鍵。

## 進階頁內容維護

首頁維持入門與下載；導覽、輸入法區與頁尾連至 `advanced.html`。常見問題搬至 `faq.html`，首頁僅保留入口；三頁導覽與頁尾互相連結。Android 地球鍵／切回其他輸入法的問答依 [issue #147 維護者回覆](https://github.com/polobread/KeyKey/issues/147#issuecomment-7242409005)整理，另核對 Android 設定字串及 CHANGELOG 中的長按「設」入口。進階頁整理五種注音鍵位、共用模型、繁簡輸出、候選窗、iPhone Duo 與行動鍵盤版面、自訂詞及學習。

模型筆數已唯讀核對正式 `KeyKey.db` 與 `smart-mandarin-model-manifest.json`：126,199 筆 Unigram、871,383 筆 Bigram；SHA-256 `4d6a1a8b702022d7d8b33999879f5e85276f7f31f8728f3a10cc1b4b10be4bf2`。數字代表模型資料列，並非不重複詞數或輸入正確率。模型變動時重新核對，不使用 CHANGELOG 的歷史筆數。

五種鍵位表格的「你好」均明確輸入三聲：標準 `su3cl3`、許氏 `nefhwf`、漢語拼音 `ni3hao3`、倚天 `ne3hz3`、倚天 26 鍵 `nejhzj`。省略聲調的 `nihao` 與 `nehw` 另說明前提。

macOS 輕按左或右 Shift 可切換中英文，預設開啟；「琦琦選單 → 偏好設定… → 一般」可關閉「單按 Shift 切換中英文」，長按或組合鍵保留原用途。

macOS 的繁轉簡從右上角琦琦選單的「繁體中文轉簡體」開啟，屬內建輸出過濾器；已核對 `OpenVanillaController.mm`、`OVOFHanConvert.h` 與 `GuanyinmaMacAdapterTests.mm`。跨平台表同名設定欄的「—」不能據此推定沒有功能。候選窗 70%–300% 比例限 Windows／macOS；iOS 實體鍵盤限 App 編輯器；手機自訂詞交換不宣稱包含完整學習資料。

## 奇摩輸入法轉用說明

首頁新增給原 Yahoo! 奇摩輸入法（Yahoo! KeyKey）使用者的轉用入口，詳細相容範圍放在 `advanced.html#yahoo-keykey`，FAQ 另提供簡短問答。說明依原專案 README、macOS／Windows 安裝指南與 `docs/GUANYINMA_MACOS_ADAPTER.md` 整理：琦琦為開源現代化分支，保留四種輸入方式與五種注音配置；好打注音模型並未使用 Yahoo 未釋出的中研院語料，不承諾候選排序相同。

資料相容僅明列 macOS 支援的 `MJSR version 1.0.0` 手動匯入，不推定任意 Yahoo Windows 舊版資料皆能匯入，也不宣稱自動繼承設定或全部學習。原始備份應保留；桌面安裝及升級流程以各平台指南為準。

## 圖片來源

桌面好打注音示範使用 Windows 1.5.1 截圖與使用者提供的 macOS 1.5.3 實拍，倉頡提前選字示範使用 Windows 1.5.1 截圖；聲調比較使用使用者於 2026-12-06 提供的 Android 1.5.5 虛擬鍵盤操作原圖。截圖版本與商店目前提供的版本分開記錄，不以圖片版號推定發布狀態。Android 比較保留完整原圖，未後製組字、讀音或候選內容。

| 本站檔案 | 來源與用途 |
| --- | --- |
| `assets/images/windows-candidates-100.jpg` | 原專案 `docs/images/keykey-windows-v152-candidate-100.png`；實際檔案為 JPEG（82 × 192），僅改副檔名，位元組不變 |
| `assets/images/windows-candidates-200.jpg` | 原專案 `docs/images/keykey-windows-v152-candidate-200.png`；實際檔案為 JPEG（162 × 382），僅改副檔名，位元組不變 |
| `assets/images/keykey-ios-v151-duo-split-landscape-simulator.png` | 原專案同名 `docs/images/` 原圖（2853 × 2007）；iOS 1.5.1 模擬器，iPhone Duo 內螢幕橫式分離鍵盤 |
| `assets/images/keykey-windows-general-settings.png` | 使用者於 2026-12-02 提供的 Windows 一般設定原圖（874 × 702），畫面內顯示 1.5.3；未改勾選狀態或介面文字 |
| `assets/images/keykey-windows-v151-win06-traditional-candidates-win11.png` | 原專案同名 `docs/images/` 截圖（507 × 354）；Windows 1.5.1 傳統注音逐字選字 |
| `assets/images/keykey-windows-v151-win07a-smart-wan-candidates-win11.png` | 原專案 `docs/images/keykey-windows-v151-win07a-smart-wan-candidates-win11.png`；Windows 1.5.1 句中選字 |
| `assets/images/keykey-windows-v151-win09b-cangjie-candidates-win11.png` | 原專案 `docs/images/keykey-windows-v151-win09b-cangjie-candidates-win11.png`；Windows 1.5.1 倉頡輸入竹大後提前選喬 |
| `assets/images/macos-smart-composition.png` | 使用者於 2026-12-02 提供的 Tart macOS 1.5.3 操作原圖（393 × 378）；以「請假要去哪裡玩呢去海邊」示範，「假」以四聲 ㄐㄧㄚˋ 輸入，圖中候選「玩」已反白 |
| `assets/images/macos-general-settings.png` | 使用者提供的 macOS 一般偏好設定原圖（480 × 608），已勾選「單按 Shift 切換中英文」 |
| `assets/images/android-traditional-v1.5.5.jpg` | 使用者提供的 Android 1.5.5 虛擬鍵盤原圖（570 × 1280）；傳統注音逐字輸入與選字 |
| `assets/images/android-smart-tones-v1.5.5.jpg` | 使用者提供的 Android 1.5.5 虛擬鍵盤原圖（570 × 1280）；好打注音未開啟省略聲調 |
| `assets/images/android-smart-omit-tones-v1.5.5.jpg` | 使用者提供的 Android 1.5.5 虛擬鍵盤原圖（570 × 1280）；好打注音開啟省略聲調（實驗中） |
| `assets/images/keykey-icon.png` | 原專案 `Source/Loaders/iOS-Keyboard/ContainerApp/Assets.xcassets/AppIcon.appiconset/AppIcon.png`（1024 × 1024） |

兩張 macOS 圖片均直接使用使用者提供的原檔，沒有裁切、放大或改寫圖片文字。Mac 一般設定與 Shift 說明放在進階頁的獨立段落，首頁亦提供入口。桌面圖片以原始像素尺寸呈現，窄螢幕等比例縮放；每張操作截圖均提供「查看原圖」連結。

三張 Android 示範使用同一句「請假要去哪裡玩呢去海邊」，分別比較傳統注音、好打注音未開啟省略聲調、好打注音開啟省略聲調（實驗中）。

目前三張圖片均為使用者提供的完整原檔（570 × 1280），依序對應附件 `2440.png`、`2441.png`、`2442.png`；附件實際格式為 JPEG，只更名為 `.jpg` 保存，位元組不變，未裁切或重繪內容。舊版 1.5.3 圖片保留作歷史素材，首頁與「查看原圖」連結均改用 1.5.5。

## 本句操作動作比較

下表沿用 Android 1.5.3 的既有實測，未以這次提供的 1.5.5 截圖重新量測操作次數。原實測來源為 KeyKey 提交 `efa6ea075b26acad8ef883ff2e6a99bab2580d2d` 的 `assembleDebug` 建置（versionCode `1005003`），環境為 Pixel 9 Pro XL 模擬器／Android API 37、觸控鍵盤、無外接鍵盤。計次包含最後 1 次 Enter 確認。

每組開始前皆清空學習資料，從空白欄位輸入到 App 完整確認「請假要去哪裡玩呢去海邊」，最後文字均與示範句一致。

| 輸入方式 | 注音按鍵 | 選字修正 | 確認 | 合計 |
| --- | ---: | ---: | ---: | ---: |
| 傳統注音 | 36 | 4 | 1 | 41 |
| 好打注音，未開省略聲調 | 36 | 2 | 1 | 39 |
| 好打注音，開啟省略聲調 | 25 | 2 | 1 | 28 |

傳統注音直接改選「假、哪、裡、玩」各一次；首選可隨後續輸入自動確認，沒有刻意逐字多按確認。兩組好打注音的 2 次選字修正，皆為點字開候選 1 次、選「玩」1 次。三組皆無翻頁。

本句好打注音未開省略比傳統少 2 次；開啟省略比傳統少 13 次，比未開省略少 11 次。此為同一句在這次設定與操作下的實測結果，不是理論最低動作數，也不代表所有句子均能節省相同次數。

使用產品圖示與名稱不表示軟體授權授予商標、品牌或背書權利。軟體與資料的授權範圍請參閱[原專案授權說明](https://github.com/polobread/KeyKey/blob/master/LICENSING.md)。琦琦輸入法不是 Yahoo 官方產品，與 Yahoo 無隸屬關係。

開發初衷入口使用站內 `about.html`，內容依原專案 README 的開發初衷整理。入口不依賴 GitHub 的中文標題錨點，頁內 ID 亦使用英文；GitHub 專案連結保留為選讀來源。
