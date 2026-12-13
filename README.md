# OpenMICR website

[Live website](https://openmicr.vercel.app) · [Interactive demo](https://openmicr.vercel.app/#demo) · [React Native library](https://github.com/Roshankrsoni/react-native-check-scan-micr)

This repository contains the static website for OpenMICR. Visitors can drag the scanner across a sample cheque, replay US, Canadian and Indian scans, inspect the JSON and explore eight country profiles. The demo uses recorded output from the native reader. It accepts no personal cheque uploads.

## Local preview

Run the following command from the repository root, then open [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

The site uses plain HTML, CSS and JavaScript. It requires no build step or API keys. Sound effects use the Web Audio API and start muted.

## Deployment

Serve the repository root as a static site. If the production domain changes, update the canonical URL, social metadata, structured data, sitemap and robots.txt together.

## Licence

The site code uses the [MIT licence](LICENSE). The MICR glyphs retain their [SIL Open Font Licence](font/LICENCE.md).
