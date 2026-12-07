# DEL × SpeedX FAY Driver Center

Short how-to pages for delivery drivers at the SpeedX Fayetteville (FAY) warehouse. A driver scans a QR code on the wall and lands on one page. There is no app, no login, and no PDF.

Live site (after GitHub Pages is enabled on `main`):

https://del-express.github.io/del-driver-center/

The pages are plain HTML, CSS, and JavaScript, laid out for a phone. Drivers open them in iPhone Safari or Android Chrome. There is no separate desktop layout. English is the default. The header switches among English, Español, and 中文. The choice is saved on the phone. `?lang=es` opens Spanish. `?lang=zh` opens Simplified Chinese.

## Pages

Each QR points at a stable address. Editing the words does **not** change the address, so you do not reprint the QR.

| Page | Post the QR at | Address |
| --- | --- | --- |
| Home | Entrance | `/` |
| Package Pickup | Pickup Area | `/pickup.html` |
| Package Returns | Return Area | `/returns.html` |
| Delivery & POD | POD Photo Board | `/pod.html` |
| Missing / Wrong Package | Manager Desk | `/missing.html` |
| Unable to Finish Route | Dispatch Board | `/unable-to-finish.html` |
| Payment & Schedule | Payment Desk | `/payment.html` |
| Contact Driver Support | Support Board | `/support.html` |
| End of route | After delivery | `/finish.html` |
| Sign-off desk (opens Pickup, where you count, sign, and get the exit code) | Sign-off Desk | `/signoff.html` |
| New driver | Onboarding Desk | `/onboarding.html` |

The printable sheet is [qr/print.html](qr/print.html). It lists the same spots in English and Chinese.

## Edit the words

All on-screen text is in [assets/content.js](assets/content.js). There are two blocks: `en` (English) and `es` (Spanish).

1. Open `assets/content.js`.
2. Change the words inside the quotes.
3. Change the same sentence in `en`, `es`, and `zh`. Keep the same order.
4. Do not rename an `id` such as `"pickup-arrive"`. Photos and videos use that id.
5. To make a few words bold, wrap them: `**not**`.
6. Save the file and commit it. Refresh the phone. If the old text is still there, pull to refresh or close the tab and open it again.

Check that English and Spanish still match:

```bash
node tools/check_content.js
```

## Swap a photo

The Delivery & POD page already shows the example photos in `assets/pod/`. Every other step stays text-only until you set a photo path. The counting diagram on the pickup page stays either way.

1. Put the image file in `assets/photos/`. JPEG or PNG is fine. Keep it small (a phone photo under about 200 KB loads faster on a weak signal).
2. Open [assets/config.js](assets/config.js).
3. Find the step id. Set `photo` to the path from the site root:

```js
"pickup-arrive": {
  photo: "assets/photos/pickup-arrive.jpg",
  video: ""
},
```

4. Leave `photo` as `""` and that step shows no picture.

The sentence under a photo stays in `assets/content.js` (`text`). The `photo` field there is only the description used as the image label once a file is set.

## Add a short video

Paste an unlisted YouTube link into the same step in `assets/config.js`:

```js
"pickup-arrive": {
  photo: "",
  video: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
},
```

`youtu.be/...` links work too. Leave `video` as `""` and the play button stays hidden. The video loads only after the driver taps play.

## Contacts, payday, and the payment form

These live in `assets/config.js`.

| Setting | What to put | Status |
| --- | --- | --- |
| `support.phone` | Full number with country code, including the leading `+` | **TODO.** Leave blank. Do not invent a number. |
| `support.whatsapp` | Country code and number, digits only | **TODO.** Leave blank. |
| `support.sms` | Same shape as the phone | **TODO.** Leave blank. |
| `payday.en` / `payday.es` / `payday.zh` | Payday and the weekly schedule, one short note in each language | **TODO.** Leave blank. |
| `paymentFormUrl` | English direct-deposit form | Set. Do not change unless the form moves. |
| `paymentFormUrlEs` | Spanish form (`?lang=es`) | Set. |

Until phone, WhatsApp, SMS, and payday are filled in, the site shows a yellow **TODO** box. It tells the driver to ask the manager. It does not show a made-up number.

Payment form:

- English: https://del-express.github.io/del-driver-payment-info/
- Spanish: https://del-express.github.io/del-driver-payment-info/?lang=es

## Regenerate the QR codes

You only need to do this if a page address changes, or if you add a new page.

```bash
pip install "qrcode[pil]"
python3 qr/generate_qr.py
```

The script writes one PNG per page into `qr/` and refreshes `qr/print.html`. Open `qr/print.html` in a browser and print it. Post each code at the spot named on the sheet.

To add a page: create the HTML file (copy `pickup.html` and change `data-page`), add the words under `pages` in `assets/content.js` in English, Spanish, and Chinese, add the page to the `PAGES` list in `qr/generate_qr.py`, then run the script.

## Publish

The site is served by GitHub Pages from the **main** branch, folder **/** (the repository root).

If Pages is not on yet, in the repo on GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → Branch: main, Folder: / (root) → Save.** The address above starts working a minute or two later.

There is no build step. Do not run `npm`.

## 中文说明

这是费耶特维尔（FAY）仓库司机用的手机说明页。司机扫描墙上的二维码即可打开，不用登录，也没有 PDF。

- **改文字：** 编辑 `assets/content.js`。英文在 `en`，西班牙文在 `es`，简体中文在 `zh`。三处都要改，顺序保持一致。不要改 `id`。需要加粗时用 `**文字**`。页顶可以切换 English / Español / 中文，手机会记住。链接加 `?lang=zh` 直接打开中文。
- **换照片：** 把图片放到 `assets/photos/`，然后在 `assets/config.js` 里把对应步骤的 `photo` 写成 `assets/photos/文件名.jpg`。留空 `""` 则这一步不显示图片。取货页的列数示意图会一直保留。
- **加视频：** 在同一步骤的 `video` 里粘贴未公开的 YouTube 链接。留空则不显示播放按钮。
- **电话、WhatsApp、短信、发薪日：** 都在 `assets/config.js`。目前是 **TODO**，请留空，等公司确认后再填。不要编造电话号码。工资表链接已经填好，英文和西班牙文（`?lang=es`）各一个。
- **二维码：** 只改文字不用重印。只有网址变了才需要运行 `python3 qr/generate_qr.py`，然后打印 `qr/print.html`。
