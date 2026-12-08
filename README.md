# Orbit Atlas

**A calm, interactive field guide to our cosmic neighbourhood.**

Orbit Atlas is a responsive, browser-based learning project for exploring the eight planets, reading short notes about landmark space missions, and making astronomical distances a little easier to picture. It is designed to be approachable for curious learners and straightforward for first-time open-source contributors.

> Project status: **early-stage open-source project**. The current release is a front-end learning experience with a small, curated dataset. It does not claim to be a live mission tracker or a scientific database.

## Live demo

After enabling GitHub Pages, add your published URL here:

`https://paragojah863-a11y.github.io/orbit-atlas/`

## What you can do

- **Explore the planets:** browse all eight planets, search by name or description, and filter by rocky worlds, gas giants, and ice giants.
- **Open field notes:** read an accessible detail panel with introductory facts and links to NASA's primary-source pages.
- **Save notes:** bookmark planets and missions. Saved IDs are stored locally in your browser with `localStorage`; no account is needed. Open the Saved panel in the header to revisit or remove them.
- **Convert distances:** convert astronomical units (AU) into kilometres and light-travel time (1 AU = 149,597,870.7 km; light speed 299,792.458 km/s), or fill in a planet’s average distance from the Sun with one tap.
- **Test your knowledge:** answer a shuffled six-question quiz, read the explanation for each answer, and see your score.
- **Share a field note:** opening a note adds `?note=mars` (or another id) to the address bar, so you can link straight to it. Press `/` to jump to search.
- **Use it on mobile:** the layout adapts to phones, tablets, and desktop screens.

## Preview

Add screenshots here after publishing. Suggested captures:

1. `docs/preview-home.png` — desktop hero and planet grid.
2. `docs/preview-mobile.png` — mobile layout.
3. `docs/preview-detail.png` — an open planet field note.

For exact GitHub repository setup and publishing steps, see [GITHUB_SETUP.md](GITHUB_SETUP.md).

## Getting started

Orbit Atlas uses plain HTML, CSS, and JavaScript. There is no build step, package manager, or API key.

### Option A — open the project directly

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

Some browsers restrict certain features when files are opened directly. For a more reliable local preview, use Option B.

### Option B — run a local web server

With Python installed, open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser. Stop the server with `Ctrl + C`.

## Project structure

```text
orbit-atlas/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml
│   │   └── feature_request.yml
│   ├── PULL_REQUEST_TEMPLATE/
│   │   └── pull_request_template.md
│   └── workflows/
│       └── deploy-pages.yml
├── docs/
│   └── TESTING.md
├── .editorconfig
├── .nojekyll
├── CLAUDE.md
├── app.js          # Rendering, search, filters, saved notes, converter and quiz
├── data.js         # Curated planet, mission and quiz content
├── index.html      # Semantic page structure
├── styles.css      # Responsive visual design and component styles
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── GITHUB_SETUP.md
├── LICENSE
├── README.md
└── SECURITY.md
```

## How it works

- `index.html` provides the page structure and loads the stylesheet and two JavaScript files.
- `data.js` exposes the curated starter content as `window.ATLAS_DATA`.
- `app.js` renders the content and handles search, filters, saved notes, the converter, quiz, and detail dialog.
- `styles.css` contains the visual system, responsive layouts, and reduced-motion support.
- `CLAUDE.md` documents the project conventions for AI-assisted development; `docs/TESTING.md` contains a manual release checklist.
- Saved notes use the browser's local storage under the key `orbit-atlas-saved-v1`.

## Data and sources

The descriptions are introductory summaries, not a substitute for scientific references. Please check the linked primary sources before adding or changing factual claims. The current content links to:

- [NASA — Solar System Facts](https://science.nasa.gov/solar-system/solar-system-facts/)
- [NASA — Solar System Exploration](https://science.nasa.gov/solar-system/exploration/)
- [NASA — Mercury](https://science.nasa.gov/mercury/)
- [NASA — Venus](https://science.nasa.gov/venus/)
- [NASA — Earth](https://science.nasa.gov/earth/facts/)
- [NASA — Mars](https://science.nasa.gov/mars/)
- [NASA — Jupiter](https://science.nasa.gov/jupiter/)
- [NASA — Saturn](https://science.nasa.gov/saturn/)
- [NASA — Uranus](https://science.nasa.gov/uranus/)
- [NASA — Neptune](https://science.nasa.gov/neptune/)
- [NASA — Voyager mission overview](https://science.nasa.gov/mission/voyager/mission-overview/)
- [NASA — Cassini](https://science.nasa.gov/mission/cassini/)
- [NASA — Mars 2020 Perseverance](https://science.nasa.gov/mission/mars-2020-perseverance/)
- [NASA — James Webb Space Telescope](https://science.nasa.gov/mission/webb/)

NASA is not affiliated with or endorsing this independent project. Planet and mission content is included for educational purposes and linked to NASA for further reading.

## Accessibility and compatibility

The project aims to support keyboard navigation, visible focus states, labelled form controls, semantic sections, dialog-based details, live status messages, and reduced-motion preferences. Please report any accessibility barriers through the issue tracker. Browser support depends on modern HTML dialog, CSS, and JavaScript features.

## Roadmap

Ideas for future contributions (not promises or completed features):

- Add more celestial objects, such as dwarf planets, moons, asteroids, and comets.
- Add a glossary for common astronomy terms.
- Add optional NASA image integration with a documented, user-provided API key.
- Add automated checks for factual content and accessibility.
- Add translations and more learning questions.

## Contributing

Contributions are welcome, especially corrections backed by reputable sources, accessibility improvements, bug fixes, and small learning features. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Please keep changes focused and avoid adding unverified scientific claims.

## License

This project is released under the [MIT License](LICENSE). Third-party sources and trademarks remain the property of their respective owners.

## Maintainer

Created as an independent learning and open-source project by [@paragojah863-a11y](https://github.com/paragojah863-a11y).
