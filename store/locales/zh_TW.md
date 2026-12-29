# zh_TW

Prepared for the Chrome Web Store dashboard. Not yet applied: the extension was submitted as version 1.3.2 on December 28, 2026 and is pending review, so it is not on the Chrome Web Store yet. Paste these after the first release is published.

## Summary

反白任意價格，按右鍵，即可在小卡片中查看換算結果。預設貨幣只需設定一次，隨時可更改。

## Description

您正在預訂以加幣計價的飯店、以歐元計價的火車票或以日圓計價的航班嗎？反白價格，按右鍵，即可在選擇內容旁的小卡片中以您的貨幣查看。

無需重新整理頁面。無需更改網站的貨幣設定而遺失預訂進度。無需開啟換算分頁重新輸入數字。

運作方式：

- 反白任意價格並按右鍵。第一個選單項目會使用您的預設貨幣一鍵換算，例如 CAD 到 USD。
- 子選單提供雙向的其他貨幣，卡片本身也有完整清單的下拉選單，因此更改貨幣無需第二次按右鍵。
- 在工具列彈出視窗或卡片中一次性設定預設的換算自和換算為貨幣。它們驅動選單和 Ctrl+Shift+Y 鍵盤快速鍵。
- 如果價格標明了貨幣，如 C$450 或 €525，將自動使用該貨幣。單獨的 $450 使用您的預設貨幣，因為在加拿大網站上它表示加幣。
- 反白整個價格區塊，如「$120 每晚，$840 總計」，每個數字都會被換算。
- 無需離開頁面即可複製結果或交換貨幣對。

匯率是經 Frankfurter (frankfurter.dev) 提供的中央銀行每日參考匯率，每張卡片上都顯示日期。它們非常適合在預訂時比較價格。您的發卡機構匯率會略有不同。

隱私優先：您反白的金額在您自己的電腦上換算，絕不會傳送到任何地方。沒有帳戶，沒有分析，也沒有資料收集。擴充功能不要求對網站的常駐存取權；只有當您在某頁面上呼叫它時，它才能在該頁面繪製卡片。

在 MIT 授權下免費且開放原始碼。完整原始碼位於 GitHub 的 https://github.com/dairong/highlight-currency-converter，您可以在那裡準確了解擴充功能的功能、回報問題或提出改進建議。
