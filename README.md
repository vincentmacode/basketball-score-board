# Basketball Scoreboard

A scoreboard for keeping track of a basketball game: Home and Guest scores, +1/+2/+3 buttons and a 24-second shot clock, in a digital-display style. It's built with plain HTML, CSS and JavaScript: no frameworks, no dependencies and no build step.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)
[![Live demo](https://img.shields.io/badge/demo-live-00C7B7?logo=netlify&logoColor=white)](https://calm-jelly-scoreboard.netlify.app/)

[Live demo](https://calm-jelly-scoreboard.netlify.app/) · [Features](#features) · [Getting started](#getting-started) · [How it works](#how-it-works) · [Contributing](#contributing) · [License](#license)

**▶ [Try it live at calm-jelly-scoreboard.netlify.app](https://calm-jelly-scoreboard.netlify.app/)**. There's nothing to install: open the link and start keeping score.

[![The scoreboard with red digital numbers for Home, Guest and the shot clock on a blue panel](docs/screenshot.png)](https://calm-jelly-scoreboard.netlify.app/)

---

## Table of contents

- [Features](#features)
- [Controls](#controls)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Customisation](#customisation)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Acknowledgements](#acknowledgements)
- [License](#license)

## Features

- **Two teams:** separate Home and Guest scores.
- **Quick scoring:** +1, +2 and +3 buttons for free throws, field goals and three-pointers.
- **24-second shot clock:** starts when the page loads, counts down every second and restarts automatically at zero.
- **Resets:** one button sets both scores back to 0, and another restarts the shot clock.
- **Scoreboard look:** red seven-segment digits from a bundled display font, on black panels.
- **Zero dependencies:** static files plus one font. It runs anywhere that can serve HTML.

## Controls

| Button        | Action                                   |
| ------------- | ---------------------------------------- |
| **+1**        | Add 1 point (free throw)                 |
| **+2**        | Add 2 points (field goal)                |
| **+3**        | Add 3 points (three-pointer)             |
| **Reset**     | Set both scores to 0                     |
| **Reset Timer** | Restart the shot clock from 24         |

The **+1**, **+2** and **+3** buttons appear under each team's score.

## Getting started

### Prerequisites

- A current web browser.
- Optional: [Python 3](https://www.python.org/) or [Node.js](https://nodejs.org/), if you want to run a local web server.

### Installation

```bash
git clone https://github.com/vincentmacode/basketball-score-board.git
cd basketball-score-board
```

There is nothing to install.

### Running locally

Open `index.html` directly in your browser, or serve the folder:

```bash
# Python 3
python3 -m http.server 8000

# or Node.js
npx serve .
```

Then open <http://localhost:8000> for Python, or the URL that `serve` prints.

## Project structure

```text
basketball-score-board/
├── index.html        # Markup: Home and Guest panels, the shot clock and the buttons
├── styles.css        # Layout, colours and the @font-face for the digits
├── script.js         # Score counters, shot clock and resets
├── scoreboard.ttf    # "Cursed Timer ULiL" display font
├── docs/
│   └── screenshot.png
├── LICENSE
└── README.md
```

## How it works

**Scores.** `script.js` keeps two counters, `countHome` and `countGuest`. Each button calls a small function, such as `homeTwo()` or `guestThree()`, that adds its points and writes the new total with `textContent`. `resetScores()` sets both back to 0.

**Shot clock.** `startTimer()` runs when the page loads:

1. It sets the clock to 24 and starts a one-second `setInterval`.
2. Each tick lowers the count by one and updates the display.
3. At zero, it clears the interval and calls itself again, so the clock loops.

`clearInterval` always runs first, so only one timer is ever running. **Reset Timer** calls `resetTimer()`, which restarts the countdown from 24.

**Font.** `styles.css` loads `scoreboard.ttf` with `@font-face` and uses it for the team names, scores and shot clock.

## Customisation

- **Shot-clock length:** change the `24` in `startTimer()` and `resetTimer()` in `script.js`, and the starting value in `index.html`. For example, use 30 for some leagues or 14 for an offensive-rebound reset.
- **Team names:** edit the two `<h3>` headings in `index.html`.
- **Colours:** the panel, border and digit colours are in `styles.css`.

## Deployment

The app is deployed on **Netlify** at <https://calm-jelly-scoreboard.netlify.app/>.

The app is fully static, so any static host works: GitHub Pages, Netlify, Vercel or Cloudflare Pages.

**To host your own copy on GitHub Pages:**

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then click **Save**.
4. After a minute or two, the site is live at `https://<your-username>.github.io/basketball-score-board/`.

## Roadmap

These are known limitations and ideas for improvement:

- [ ] Add pause and resume for the shot clock. Right now it never stops.
- [ ] Add a game clock and a period/quarter counter.
- [ ] Highlight the team that's leading.
- [ ] Add a way to undo or subtract points after a mistake.
- [ ] Make duplicate IDs unique: `buttons` and `reset-btn` are each used twice in `index.html`.
- [ ] Replace the inline `onclick` attributes with `addEventListener`, and merge the six score functions into one.
- [ ] Make the layout responsive. The board is a fixed 620px wide, so it overflows on phones.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/your-feature`.
3. Commit your changes with a clear message.
4. Push the branch and open a pull request that describes what changed and why.

Please keep the project dependency-free.

## Acknowledgements

- The digits use the **Cursed Timer ULiL** font, © 2018 Estudios Heaven Castro.

## License

The code in this project is licensed under the [MIT License](LICENSE).

The font file `scoreboard.ttf` (Cursed Timer ULiL) is third-party work and isn't covered by this license. It stays under its author's own terms, so check them before reusing the font elsewhere.
