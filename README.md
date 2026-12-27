# พี่ไออุ่น รับสอนพิเศษ

One-page site: https://cchaeli.github.io/IounProfile/

Plain HTML, CSS and JavaScript. There is nothing to install or build.

## Edit

- **Text and prices:** `index.html`. Prices are in the `<table>` under "Private Class". If the lowest price changes, also update the `description` line near the top.
- **Teaching style:** add a new `<section>` at the `สไตล์การสอน` comment in `index.html`.
- **Colours and fonts:** the `:root` block at the top of `css/style.css`.
- **Motion:** `js/main.js`. Visitors who turn on "reduce motion" get a still page.

## Preview

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open http://localhost:4173

## Publish

On GitHub: Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save.

## Credits

Fonts: Chonburi, Charmonman, IBM Plex Sans Thai Looped (SIL Open Font License, in `assets/fonts`).
Motion: GSAP (https://gsap.com/standard-license).
Photos and collage artwork from the owner's Canva design. Paper textures were made for this site.

## ใส่คลิปแนะนำผู้สอน

ใน `index.html` หา `class="intro-clip"` แล้วแทนที่ของข้างในด้วยคลิปจริง เช่น

    <video src="assets/intro.mp4" controls playsinline preload="metadata"></video>
