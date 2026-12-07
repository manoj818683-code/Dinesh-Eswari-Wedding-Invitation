# కొండా వారి వివాహ ఆహ్వాన పత్రిక

A static Telugu wedding invitation website for desktop/Windows and mobile screens.

## Main files

- `index.html` — page structure and invitation sections.
- `script.js` — all invitation data and the website interactions (opening doors, music, scratch-to-reveal date, gallery, date/time formatting and Google Maps links).
- `styles.css` — all visual styling. It contains clearly labelled **WINDOWS / DESKTOP** rules and separate **MOBILE** responsive rules.
- `assets/` — background images, gallery photos and instrumental music.
- `vercel.json` — static-site settings for Vercel.

## Edit invitation details

All invitation text and event information is now kept together near the top of `script.js` under the heading:

`INVITATION DATA — edit the details in this section only.`

Edit the values between quotation marks. Keep the commas, braces and quotation marks.

- Names and parents: `groom` and `bride`
- Wedding: `wedding`
- Reception: `reception`
- Main Telugu wording: `headingTelugu`, `welcomeTelugu`, `messageTelugu`, and `footerTelugu`
- Background image: `photo`
- Music file: `musicFile`

Dates must use `YYYY-MM-DD` (example: `2026-12-19`). Times must use 24-hour `HH:MM` format (examples: `04:36` and `19:00`). The page displays the time in 12-hour format.

Venue and address fields ending in `Te` are the Telugu text displayed to guests. The English `venue`, `address`, and `mapUrl` values are used for Google Maps links.

There is no separate `invitation-data.js` file; the invitation data is included in `script.js`.

## Desktop and mobile styling

Open `styles.css`:

- Find **WINDOWS / DESKTOP** for the default desktop layout, typography, colors, spacing and component sizes.
- Find **MOBILE** for phone and small-screen layout adjustments.
- The mobile rules override desktop values on smaller screens. Keep the sections separate when making changes.

The JavaScript behavior is shared between desktop and mobile; responsive layout is controlled by CSS.

## Replace images and music

Use the same filenames in the `assets` folder when replacing files:

- `temple-reference.jpg` — full invitation background and opening-screen image.
- `gallery-1.jpg` through `gallery-4.jpg` — the four horizontal gallery photos.
- `reveal-photo.jpg` — retained in the assets folder for future use; it is not the current four-photo gallery.
- `wedding-instrumental.wav` — instrumental music.

## Preview

Open `index.html` in a browser. Click **Tap to open invitation** to start the door-opening animation and music. Test the scratch-date panel, music control, gallery arrows and dots, and both Google Maps buttons. Also test the page on a phone.
