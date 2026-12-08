# Weather Card UI Upgrade

A responsive HTML/CSS/JavaScript recreation of the supplied **WEATHER CARD UI UPGRADE** video.

## Included
- Basic weather card with Sunrise (6:05 am), Sunset (6:53 pm), blue daylight track and sun marker.
- Premium weather card with pale blue gradient background, circular sunrise/sunset icons, decorative clouds, blue progress track, large sun marker and Day Progress pill.
- Interactive range control: drag across the premium card to move the sun marker and update the progress percentage and Morning/Midday/Evening label.
- Responsive mobile layout and reduced-motion support.

## Run
No package installation or build step is required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser.

## Structure
```text
weather-card-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity note
The video clearly shows the basic and premium weather card designs, fixed sunrise/sunset times, daylight progress line, sun marker, clouds, and the HTML/CSS code preview. The original code panel is small and not fully legible, so this is a complete runnable reconstruction of the visible UI, not a verbatim extraction of every original source line. Weather times are demo values; no live weather or location API is connected.
