# zh_CN

Prepared for the Chrome Web Store dashboard. Not yet applied: the extension was submitted as version 1.3.2 on December 28, 2026 and is pending review, so it is not on the Chrome Web Store yet. Paste these after the first release is published.

## Summary

高亮任意价格，右键点击，即可在小卡片中查看换算结果。默认货币只需设置一次，随时可更改。

## Description

您正在预订以加元计价的酒店、以欧元计价的火车票或以日元计价的航班吗？高亮价格，右键点击，即可在选择内容旁的小卡片中以您的货币查看。

无需刷新页面。无需更改网站的货币设置而丢失预订进度。无需打开换算标签页重新输入数字。

工作原理：

- 高亮任意价格并右键点击。第一个菜单项会使用您的默认货币一键换算，例如 CAD 到 USD。
- 子菜单提供双向的其他货币，卡片本身也有完整列表的下拉菜单，因此更改货币无需第二次右键点击。
- 在工具栏弹出窗口或卡片中一次性设置默认的换算自和换算为货币。它们驱动菜单和 Ctrl+Shift+Y 键盘快捷键。
- 如果价格标明了货币，如 C$450 或 €525，将自动使用该货币。单独的 $450 使用您的默认货币，因为在加拿大网站上它表示加元。
- 高亮整个价格块，如“$120 每晚，$840 总计”，每个数字都会被换算。
- 无需离开页面即可复制结果或交换货币对。

汇率是经 Frankfurter (frankfurter.dev) 提供的中央银行每日参考汇率，每张卡片上都显示日期。它们非常适合在预订时比较价格。您的发卡机构汇率会略有不同。

隐私优先：您高亮的金额在您自己的电脑上换算，绝不会发送到任何地方。没有账户，没有分析，也没有数据收集。扩展程序不要求对网站的常驻访问权限；只有当您在某页面上调用它时，它才能在该页面绘制卡片。

在 MIT 许可下免费且开源。完整源代码位于 GitHub 的 https://github.com/dairong/highlight-currency-converter，您可以在那里准确了解扩展程序的功能、报告问题或提出改进建议。
