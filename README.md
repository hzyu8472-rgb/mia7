# MIA TURNS 7 · 生日邀请页

一个纯静态的单页邀请函（无框架、无依赖、无需构建），包含海报里的全部信息，并把「时间」和「地点」做成页面里最抢眼的两块内容。

## 文件

```
mia7/
├── index.html              ← 页面本体（HTML + CSS + JS 全在这一个文件里）
├── mia-7th-birthday.ics    ← 日历文件（iPhone 点「Apple Calendar」时打开的就是它）
├── tools/
│   ├── build-ics.mjs       ← 改了日期后重新生成上面的 .ics
│   └── share-card.html     ← 分享缩略图的源文件（1200×630）
├── assets/
│   ├── hero.jpg            ← 首屏照片（从海报裁出，去掉了海报上的文字）
│   ├── share.jpg           ← 分享缩略图 1200×630（WhatsApp / iMessage 预览用）
│   └── poster.jpg          ← 原始海报（页脚「View original poster」弹出的大图）
├── preview/                ← 截图，不参与部署
└── README.md
```

直接双击 `index.html` 就能看。要放到网上（发给其他家长）时，把 `index.html` 和 `assets/` 整个文件夹一起上传即可。

## 页面里有什么

全英文。整页只有三段：**首屏（含时间/地点）→ Run of Show → 页脚**，没有任何重复的信息块。

- **首屏**：`MIA TURNS 7` + 日期（Sunday, January 31, 2027 · Quarry Bay, Hong Kong）+ 照片
- **时间 / 地点卡（属于首屏，不是单独一栏）**：
  - TIME：巨型 `10:00 AM – 12:00 PM` + “2 hours · Hong Kong time (HKT, UTC+8)”
  - PLACE：`RYZE HONG KONG` + 完整英文地址 + Directions
- **Run of Show**：10:00–11:00 Jump Time（9:50 到 3/F 签到）、11:00–12:00 Party Time（1/F party deck）、12:00 Pick-up（1/F 接）
- **Waiver 卡**：说明这是场地的强制要求、提前在线签能省时间，并带一个 `Sign the waiver` 按钮；下面是**倒计时**
- **底部悬浮操作条**：Add to Calendar / Map —— 页面上**唯一**的两个按钮，始终吸底可见（首屏不再放按钮）
- 页脚可「View original poster」「Share invite」

> 原来那张独立的 When & Where 两张卡片已删除（和首屏重复），时间地点直接并入首屏；Run of Show 只写当天流程，不重复时间区间。

## 交互

| 操作 | 行为 |
| --- | --- |
| Add to Calendar | 弹出选择：**Google Calendar**（浏览器里一键加入）或 **Apple Calendar / Outlook**（下载 / 打开 `mia-7th-birthday.ics`），事件 10:00–12:00，带提前 1 小时提醒 |
| Open in Google Maps | 新窗口打开 Google Maps 搜索该场馆；**Directions** 直接进公共交通路线 |
| Sign the waiver | 打开 Ryze 的在线免责声明页（家长需提前为孩子签，18 岁以下由家长代签） |
| Copy event details | 写入剪贴板（含签到楼层、接娃楼层、waiver 链接），方便粘到 WhatsApp、微信 |
| Share invite | 支持系统分享面板（手机），否则复制页面链接 |

> .ics 与 Google 日历里的地址都写进了 `LOCATION`，日历 App 里点地点就能直接导航。

### 关于 iPhone 上的「Apple Calendar」

`.ics` 是**真实的静态文件**（`text/calendar`），不是前端临时生成的 blob。原因：iOS Safari 不支持 `blob:` 上的 `download`，点了会毫无反应。现在 iPhone 点这一项会跳转到 `/mia-7th-birthday.ics`，Safari 直接弹出系统的「加入日历」面板；桌面端（Chrome / Safari / Edge）则会下载这个文件再用日历 App 打开。

**改了日期之后一定要跑一次：**

```bash
node tools/build-ics.mjs
```

它会从 `index.html` 里的 `CONFIG` 读取时间，重新生成 `mia-7th-birthday.ics`。忘了跑的话，Google 日历链接是对的，但 iPhone 用户拿到的事件还是旧时间。

## 场地流程（来自 Ryze 确认邮件，文案按此写）

| 事项 | 事实 |
| --- | --- |
| 签到 | **3/F front desk**，建议 **9:50** 到（蹦床 10:00 开始，迟到不补时） |
| 蹦床 | 10:00–11:00，3/F 主场地（**不是包场**） |
| 派对 | 11:00–12:00，**1/F party deck**（座位有限，陪同家长位置不多） |
| 接娃 | **1/F**，12:00 |
| Waiver | 所有入场者（含陪同家长）都要签；18 岁以下由家长代签；线上签一年有效 → 页面底部的 `Sign the waiver` 按钮指向 `https://haveablast.roller.app/s/f4qvjgonv` |
| 袜子 | 派对含每人一双 Ryze 防滑袜 |

> 改这些文案时，`index.html` 里 Run of Show、drop-off 提示、`CONFIG.desc`（日历事件描述）、以及弹层里的「Copy event details」是 4 个地方，要一起改。改完 `CONFIG.desc` 记得跑 `node tools/build-ics.mjs`。

## 分享出去的链接预览（WhatsApp / iMessage）

页面 head 里写了完整的 Open Graph 标签，缩略图用 `assets/share.jpg`（1200×630，82KB）：

- 标题：`MIA TURNS 7 🎂 Birthday Invitation`
- 描述：`Sunday, January 31 · 10:00 AM – 12:00 PM · RYZE Hong Kong, Quarry Bay. Tap to add it to your calendar.`
- 图：紫色星空 + Mia 照片 + 时间地点的信息卡

要改这张图：编辑 `tools/share-card.html`，用浏览器打开后截 1200×630，或直接替换 `assets/share.jpg`（**必须 1200×630**，否则预览会被裁切）。

> ⚠️ OG 里的地址是**绝对 URL**，写死了 `https://hzyu8472-rgb.github.io/mia7/`。以后换域名要一起改。
>
> ⚠️ WhatsApp 会缓存链接预览（按 URL 缓存，几天到两周）。改完图后再发同一个链接，可能还是旧预览。解法：分享时在链接后加个参数，例如 `https://hzyu8472-rgb.github.io/mia7/?v=2`，会立刻重新抓取。

## 要改日期 / 地址？

打开 `index.html`，翻到最底部 `<script>` 开头的 `CONFIG`，只改这几行，整页（倒计时、日历事件、地图链接、复制文案）会一起变：

```js
const CONFIG = {
  start: '2027-01-31T10:00:00+08:00',   // 蹦床时间开始
  end:   '2027-01-31T12:00:00+08:00',   // 派对结束
  ...
};
```

海报上只写了 “January 31st”，没写年份，所以这里默认取了**下一个 1 月 31 日 → 2027 年**。如果实际是别的年份，把 `2027` 改掉即可（页面上硬写的日期文案 `Sunday, January 31, 2027` 和页脚 `2027.01.31` 也要一起改）。

地址、场馆名在同一个 `CONFIG` 里的 `venue` / `address` / `mapQuery`。

## 换照片

替换 `assets/hero.jpg` 即可（建议竖图 4:5，1000×1250 左右）。首屏按 4:5 裁切，用 `object-position` 控制取景：`index.html` 里搜 `object-position:50% 22%`。

## 部署（可选）

任何静态托管都行：

- **Netlify Drop**：把整个 `mia7` 文件夹拖到 app.netlify.com/drop，几秒出链接
- **GitHub Pages**：推到仓库 → Settings → Pages
- **Vercel / Cloudflare Pages**：直接导入文件夹

部署后链接可以放到微信群里，缩略图会用 `assets/poster.jpg`（已设置 og 标签）。
