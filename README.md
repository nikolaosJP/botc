# BoTC App

A lean, offline Storyteller grimoire for *Blood on the Clocktower*, in plain HTML, CSS and JavaScript.
Open `index.html` in a browser. No build step or server is required.
Play it online at https://botc.hyperkube.dev/.

## Game history

Choose **End game**, then **Good**, **Evil** or **No winner**. History saves the result and
Chronicle, including player names and roles, in this browser’s local storage. Open the same
page in the same browser profile to read them again. The hosted site and local files have
separate storage. Clearing site data, closing a private session or moving a local file can
make history unavailable. Games in progress are lost on refresh.

To remove one game, expand its entry in **History**, select **Delete game** below the Chronicle and confirm.

## Older iPhones and iPads

`index.html` needs Safari 14.1 (iOS 14.5) or newer. Anything older, down to iOS 10.3 (iPhone 5, iPad 4), is sent
to `legacy.html`: the same app, compiled from the same source for those browsers. It is a generated file, so after changing
the page, a stylesheet or a script, build it again and commit the result:

```
cd tools/legacy && npm install && node make.mjs
node tools/check-legacy.mjs     # from the top folder: tells whether legacy.html is up to date
```

Open `legacy.html?stay` to see that version in a current browser.

## Layout

```
index.html          the page: loads the stylesheets and scripts below, in order
css/                one stylesheet per part (base, scenery, home, pages, board, sheets, draw, controls, night, chronicle,
                    reference), then responsive.css for phones, tablets and short screens, and compat.css for
                    older iPads (iPadOS 14.5 to 15). As in the original,
                    a list is a paper drawn out of the tabs on the right edge, to a first stop or in full
js/core.js          constants, the in-memory state and helpers
js/ui.js            icons, tokens, scenery and the page frame
js/pages/           Home, New game, Scripts and History, the players' character sheet
js/game/            the board and where its seats go (layout.js, after the original), the Chronicle,
                    night actions, the draw, the day timer
js/reference.js     the rules reader and the character wiki
js/overlays.js      sheets and menus
js/motion.js        what keeps a page change smooth: pictures fetched early, redrawing in place, fades
js/drag.js          moving seats and reminders
js/actions.js       what each button does
js/main.js          routing, rendering and event wiring (loaded last)
js/data/            character data, Storyteller notes and the wiki text
js/lib/qr.js        the QR code encoder
tools/make-data.mjs rebuilds js/data/characters.js, js/lib/qr.js and the copied art from a botcgrimoire checkout
tools/check-history.mjs     checks completed games across sessions and storage failures (node tools/check-history.mjs)
tools/check-responsive.mjs  checks the board's frame at phone, tablet and desktop sizes (node tools/check-responsive.mjs)
tools/check-legacy.mjs      checks that legacy.html was built from the current source (node tools/check-legacy.mjs)
tools/legacy/       builds legacy.html and legacy/ (needs npm; the app itself does not)
legacy.html, legacy/        the generated version for older iPhones and iPads: don't edit by hand
assets/             art, fonts and scenery
```

The scripts are plain scripts rather than ES modules, so the app still works when `index.html` is opened
straight from disk. They share one global scope, which is why their order in `index.html` matters.

## Credits

This app is a modified version of **[BotC Grimoire](https://github.com/btroussel/botcgrimoire)** by
**[Benoît Roussel](https://github.com/btroussel)** and contributors.
The design, artwork, layout, scenery, character data and much of the behaviour come from that project.
This version rebuilds it as a single local page, without accounts or cloud storage, and adds a few features
such as the Chronicle, a rules reader, an offline character wiki and a character sheet QR code.
All credit for the original app goes to its author. Please support and star
[the original project](https://github.com/btroussel/botcgrimoire).

BotC Grimoire is released under the MIT licence. Its copyright notice is kept in [`LICENSE`](LICENSE).

The QR code encoder in `qr.js` is generated from the [`qr`](https://github.com/paulmillr/qr) package by
Paul Miller (MIT).

The offline character articles and [Rules Explanation](https://wiki.bloodontheclocktower.com/Rules_Explanation)
come from The Pandemonium Institute’s [Blood on the Clocktower Wiki](https://wiki.bloodontheclocktower.com/).

## Not official

This is an unofficial, non-commercial fan project, not affiliated with The Pandemonium Institute.
Blood on the Clocktower, its character art, names and ability text belong to The Pandemonium Institute.
