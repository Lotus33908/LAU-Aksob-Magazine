# AKSOB Magazine — Fall 2026 (inaugural issue)

The interactive, gamified magazine of the **Adnan Kassar School of Business** at the Lebanese
American University. Pure HTML, CSS and JavaScript: no build step, no backend.
Open `index.html` in a browser or publish the folder with GitHub Pages.

Issue theme: **The Choices That Shape Our Future.** 50 pages.

## The issue, page by page

| Pages | Section | What the reader does |
|---|---|---|
| cover | Illustrated cover: a path that becomes a series of doors | drag the corner to open |
| 1–3 | Editor's message · Dean's statement · Contents | hold to applaud; every contents line is a shortcut |
| 4–5 | **The Quarter at a Glance** | counters; four event-theme cards that flip; Balance the Books mini-game |
| 6–10 | **Cover story**: Yasser Abdul Malak, “You will not make it.” | staged opening, tap-to-turn speaker card, a path of years, a career decision, expandable insights, closing reflection |
| 11 | **The Magazine as a Journey** | pick a mood, get a four-stop route through the issue |
| 12–17 | **Made to Think** (six research stories, with the supplied photographs) | guess the poverty figures then reveal them; choose a policy priority; send a shock through a market network; hold-to-pop the top-2% answer; three "would you trust AI" decisions. Each photo opens full size, and each story's infographic opens from the chip on the photo |
| 18 | **AKSOB 30 Under 30** | thirty reserved seats; hidden-symbol reminder |
| 19–22 | **What If?** | predict the solution; step through two project files; a founder's decision; vote on which idea to revisit |
| 23 | **Faces Worth Knowing** | the semester's award recipients; nominate a professor |
| 24–27 | **Your Next Move** | think like a recruiter; choose an industry; the interview challenge; a checklist; the Opportunity Radar |
| 28–30 | **The Campus Pulse** | five polaroids that pop out; three voices; scratch to guess the moment; a reader pick |
| 31–32 | **Christmas at AKSOB** | tap ornaments to light up the campus; open the gift box (postcard, quiz, keepsake) |
| 33–35 | **Beyond Campus** | choose a priority for Jbeil; three partnership files; find your spot; recommend a place |
| 36 | **Between Classes** | pack your bag; would-you-rather |
| 37–39 | **Games: the AKSOB Challenge** | Where Is This?, Knowledge Challenge, Student vs. Faculty, Business Brain, and the five hidden symbols: one shared 50-point score |
| 40–44 | **The Arcade** | Pitch Rush, Zip, Sudoku, Queens, interview riddles, scratch card |
| 45–46 | **The Drop** | three invitations to open; vote on the next exclusive |
| 47–48 | **You Decide** | five doors, one vote; pitch a story |
| back | Next issue / closing | hall of fame, fortune scratch card |

Also throughout: the shrink-wrapped intro, realistic page flipping, red pulses on everything
clickable, confetti, synthesised sound, device leaderboards, 15 badges and **Tally the owl**.

## What is real and what is still to come

All facts, names, dates and figures come from the editorial brief (`AKSOB Magazinev0.1.docx`).
Nothing was invented to fill a gap. Where the brief says material still has to be collected
or confirmed, the page says so:

- `<span class="tbc">…</span>` is a small burgundy tag: *awaiting interview*, *to be confirmed*.
- `<div class="slot">…</div>` reserves the space for an interview, quotation or portrait and
  states the question that will be asked.

Search `index.html` for `tbc` and `slot` to get the full to-do list. The main items:

- The Dean's statement and portrait; the editor's name; credits.
- Interview with Mr. Abdul Malak, the event photographs and the student Q&A (cover story).
- Podcast excerpts, faculty research profiles, the published policy-brief recommendations.
- Project photos and status for Bkassine, Bentael and Amchit; an LAU Engine venture to spotlight.
- Recruiter insights, company discoveries, and a check of every Opportunity Radar entry.
- Campus Pulse photographs and the three short interviews; Christmas photographs and messages.
- The Jbeil roadmap's recommendations; local destinations chosen from student suggestions.
- Real campus photographs for *Where Is This?* and the filmed *Student vs. Faculty* challenge.
- The AKSOB 30 Under 30 list. Confirmed partners for The Drop.

Two things to double-check with the team: the two faculty collages
(`assets/img/faculty-excellence.jpg`, `faculty-most-cited.jpg`) are placed where the brief put
them but do not show the same number of people as the stories mention, and
`ai-workplace-illustration.jpg` is captioned as an illustrative image, not an event photograph.

### No invented results

There is no voting service or shared scoreboard behind the magazine yet, so:

- Votes, picks and forms are saved **on the reader's own device** and say so. No tallies or
  percentages are shown anywhere (`CONFIG.voting.live` in `js/config.js`).
- The AKSOB Challenge score and every leaderboard are device-only. No campus ranking or prize
  is displayed or implied.
- The applause counter counts this device's claps only.

When a real service exists, `js/features.js` (ballots, forms) and `js/challenge.js` (scores)
are the two places to connect it.

## Editing the content

Everything editorial lives in `index.html`: one `<div class="page" id="…">` per page, in
reading order.

- **Pages number themselves.** Folios, the number in each page's top line, the contents and the
  games menu are generated from the page order (`decorate()` in `js/book.js`). Add, move or
  delete a page and nothing needs renumbering. Keep the total number of pages even.
- **Link by id**, not by number: `data-goto="p-think"`. Show a page's number with
  `<span data-pn-of="p-think"></span>`.
- **Owl hints** are written on the page: `<div class="page" data-hints="first hint|second hint">`.
- **Photographs** go in `assets/img/` (JPEG, about 1200–1600px wide):
  `<figure class="photo" data-zoom="assets/img/x.jpg" data-caption="…"><img src="assets/img/x.jpg" alt="…"><figcaption>…</figcaption></figure>`.
  A tile such as `<div class="ph spot" data-art="grid"><i data-icon="map"></i></div>` stands in
  where no photograph exists yet; replace it with a `figure.photo`.
- Magazine name, issue and season: `js/config.js`. Brand colours: the tokens at the top of
  `css/base.css` and `css/sections.css` (green, cream, warm gold, burgundy).
- Pages are designed at 560 × 740 and scale with container-query units (`cqw`). Text that
  overflows is clipped like a printed page, so keep an eye on length.
- The **Opportunity Radar** is a list in `js/config.js` (`CONFIG.radar`): edit an entry's
  status, date checked or link there, without touching the page.
- **Where Is This?** photographs and answers: `CONFIG.challenge.where`.
- Knowledge Challenge questions: `KQ` in `js/challenge.js`.

### Interactive building blocks

| Markup | Behaviour |
|---|---|
| `data-hot` on any element | gets a red pulse after the page turns |
| `.pick` with `.pick__opt` buttons and matching `.pick__panel`s (one extra `.pick__panel--idle`) | choose an option, its panel appears. `data-pick="key"` remembers the choice, `data-best="1"` ticks the stronger option |
| `.pick[data-ballot="key"]` + `.ballot__btn` + `.ballot__done` | a choice that only counts after pressing the button; shows no tallies |
| `.guessgroup` with `.guess[data-answer]` sliders and a `[data-guess-reveal]` button | guess a figure, then reveal the finding |
| `.chipquiz` with `.chipbtn` buttons (one `data-ok`) | a one-question quiz |
| `.trust__row` with two `.chipbtn` and a `.trust__after` | answer yes/no, then see what really happened |
| `.net` | the market-contagion network |
| `[data-zoom="image"]` | opens a photograph or infographic full size |
| `.hsym[data-sym="key\|bulb\|compass\|cedar\|star"]` | a hidden symbol (position it with `left`/`top`) |
| `.popcard` (optionally with a hidden `.popcard__full`) | pops out into a big tilting card |
| `.flipcard` with `.flipcard__front` / `.flipcard__back` | flips on tap |
| `.acc` + `.acc__head` + `.acc__body` | accordion |
| `.popflap[data-hold="1200"]` | hold the circle until it pops; a following `.afterpop` block stays blurred until then |
| `.scratch[data-foil="gold\|silver"]` | scratch card |
| `.wyr[data-wyr="key"]` with two `.wyr__opt[data-reply]` | would-you-rather with a reply line |
| `.form[data-form="key"]`, `.checklist[data-check="key"]` | kept on the reader's device |
| `button.hold` / `.holdbar` with `data-action` | hold to fill |
| `.counter[data-to]`, `.meter__fill[data-v]`, `.stg` | animate when the page is first seen |
| `[data-goto="page-id"]`, `[data-confetti]`, `[data-share]`, `[data-copy="text"]` | jump, celebrate, copy the link, copy text |

## Icons and illustrations

There are no emoji anywhere. Pictograms are drawn as SVG in `js/icons.js`
(`<i data-icon="name"></i>`), and the larger illustrations (the cover's doors, the forest, the
Christmas campus, the market stall, the stand-in campus pictures) in `js/art.js`
(`<div class="draw" data-draw="name"></div>`). Add new drawings to those files so everything
stays in one hand.

## Sound

All effects are synthesised in the browser with the Web Audio API (`js/sfx.js`). To use real
recordings, drop files in `assets/sfx/` and map them in `js/config.js`:

```js
sounds: { files: { flip: 'assets/sfx/flip.mp3', tear: 'assets/sfx/tear.mp3' } }
```

## Games and scores

Scores, badges, votes and drafts are kept in `localStorage` under the `ledger.` prefix, so each
device has its own. The trophy button opens every board; the star button shows the badges and
has "Reset progress".

## Screens

Desktop and tablet show a two-page spread; below about 600px the engine switches to a single
page. On phones every arcade game has a "Play large" button.

## Deploying

Push to GitHub and enable Pages for the `main` branch (root). The only external resource is
Google Fonts; the page-flip engine (`js/vendor/page-flip.browser.js`, MIT) is vendored.

## Credits

- Page flipping: [StPageFlip](https://github.com/Nodlik/StPageFlip) (MIT).
- Type: Playfair Display and Inter via Google Fonts.
