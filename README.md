<div align="center">

# 💀 The-last-Push-ByJavier

### _One `git push`. Zero survivors._

🌐 **English** | [Español](README.es.md)

**Javier's badges:**
![build](https://img.shields.io/badge/build-on%20fire-red)
![tests](https://img.shields.io/badge/tests-what%20tests%3F-orange)
![css](https://img.shields.io/badge/CSS-!important-ff00ff)
![deploys](https://img.shields.io/badge/deploys-fridays%20only-yellow)
![works on](https://img.shields.io/badge/works%20on-my%20machine-brightgreen)

**The real ones (Javier has no access):**
[![CI](https://github.com/jbalaguersalas/The-last-Push-ByJavier/actions/workflows/ci.yml/badge.svg)](https://github.com/jbalaguersalas/The-last-Push-ByJavier/actions/workflows/ci.yml)
![tests](https://img.shields.io/badge/tests-78%20passing-success)
![dependencies](https://img.shields.io/badge/runtime%20dependencies-0-success)
![license](https://img.shields.io/badge/license-MIT-blue)
[![javierized](https://img.shields.io/badge/javierized-0%25-22c55e)](https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/)

**[🏠 Website](https://jbalaguersalas.github.io/The-last-Push-ByJavier/)** · **[▶️ Demo](https://jbalaguersalas.github.io/The-last-Push-ByJavier/demo/)** · **[🎮 Game](https://jbalaguersalas.github.io/The-last-Push-ByJavier/game/)** · **[📟 Javierómetro](https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/)** · **[🔥 The command](#-the-javier-command)** · **[🐛 Report a bug](https://github.com/jbalaguersalas/The-last-Push-ByJavier/issues/new/choose)** · **[❤️ Support](#-support-any-javier-in-the-world)**

</div>

<p align="center">
  <img src="assets/javier-push.gif" alt="A clean website before and after a Javier push" width="720">
</p>

> **⚠️ WARNING:** If you have a friend like Javier, change your passwords, protect your `main` branch and never, ever, give him write access.

## 💡 What is this?

**Javier** is a developer whose `git push` breaks any project. He isn't one specific person: every team has a Javier. The one who pushes to `main` on a Friday at 16:59, puts `!important` everywhere, says _"it works on my machine"_ and leaves the tests _"for later"_.

Javier is a developer. Allegedly. He doesn't write code. He writes **incidents**. Every `git push` he makes is a historic event: the CSS changes, the layout collapses, the tests stop existing and production becomes a "learning experience".

This repository is a tribute to incomplete, incorrect code that can break any project, and a tool to make sure yours isn't one of them.

The project has two halves:

| | What | For whom |
| --- | --- | --- |
| 🛠 **The useful part** | The **[📟 Javierómetro](#-javierómetro-0-javierized--perfect)**: a free quality checker for any website, in one line. Like SonarQube, but simple: it tells you what is wrong (accessibility, CSS, security, basics) and how much. **0% = perfect.** Plus [`javier blame`](#-javier-blame-how-javier-are-you), which grades your git history. | Anyone with a website, a portfolio or a repo. |
| 😂 **The fun part** | The legend of Javier: his dictionary, his stand-up, his `.gitconfig`, his LinkedIn, his bugs... And, if you get bored, a demo that breaks websites and a game. | Anyone who has survived a Javier. |

**Why?** Every bug in this repo is something a real developer has done. Laughing at Javier is the easiest way to remember not to be him, and the Javierómetro turns that joke into a checklist you can actually use.

## 📑 Table of Contents

- **😂 The legend:** [What he does](#-what-javier-does-and--what-he-doesnt) · [A day with Javier](#-a-day-with-javier) · [His code reviews](#-javiers-code-reviews) · [The Javier Effect](#-the-javier-effect) · [💥 His code](#-javiers-code) · [Dictionary](#-the-javier-dictionary) · [HTTP codes](#-http-status-codes-according-to-javier) · [The stand-up](#-javiers-daily-stand-up) · [The Last Push](#-the-last-push) · [Hall of Shame](#-hall-of-shame) · [His .gitconfig](#-javiers-gitconfig) · [His PR template](#-javiers-pull-request-template) · [Bugs](#-javiers-bugs) · [Estimates](#-estimate-converter) · [Versioning](#-semantic-versioning-javier-edition) · [status.javier.dev](#-statusjavierdev) · [His LinkedIn](#-javiers-linkedin) · [Resolutions 2027](#-new-years-resolutions-2027)
- **🛠 The useful part:** [Javierómetro](#-javierómetro-0-javierized--perfect) · [The `javier` command](#-the-javier-command) · [`javier blame`](#-javier-blame-how-javier-are-you)
- **🎮 If you get bored:** [Break it yourself](#-if-you-get-bored-break-it-yourself)
- **🤝 Community:** [How to survive](#-how-to-survive-javier) · [Do you have a Javier?](#-do-you-have-a-javier-too) · [Contributing](#-contributing) · [❤️ Support](#-support-any-javier-in-the-world)
- **🔧 Under the hood:** [How it's built](#-how-its-built) · [Accessibility](#-accessibility) · [Security](#-security) · [FAQ](#-faq) · [Roadmap](#-roadmap) · [Credits](#-credits) · [License](#-license)

---

# 📜 The legend of Javier

## ✅ What Javier does (and ❌ what he doesn't)

Found in `src/javier.js`. No tests, obviously.

```js
class Javier {
  push() {
    return git("push --force origin main"); // Friday, 16:59
  }

  pullRequest() {
    throw new Error("What's that?");
  }

  tests() {
    // TODO: tests
  }

  review(pr) {
    return "LGTM 👍"; // pr is never opened
  }

  fix(bug) {
    return [bug, bug, bug]; // fixes one, three come out
  }

  answerSlack(hour) {
    if (hour >= 17) return; // undefined, like his estimates
    return "Can you email it to me?";
  }
}
```

## 🕐 A day with Javier

His `crontab`, as is:

```bash
# m  h   dom mon dow  command
47   9   *   *   1-5  arrive --excuse "traffic"              # he works from home
0    10  *   *   1-5  standup --say "a small fix"
30   11  *   *   1-5  stackoverflow --copy question          # the question, not the answer
0    14  *   *   1-5  lunch && kill -9 $(pidof production)   # coincidence
0    16  *   *   1-5  echo "Who touched my code?"            # it was him
58   16  *   *   5    git push --force origin main
0    17  *   *   *    shutdown now                           # 🟢 out of office
```

## 💬 Javier's code reviews

Every comment Javier has ever left on a pull request:

- _"LGTM 👍"_ (2,847 files changed)
- _"nit: I'd do it differently"_ (doesn't say how)
- _"Why didn't you just use `!important`?"_
- _"Works on my machine, approved."_ (He didn't pull the branch.)
- _"Can we merge this today? It's Friday."_
- _"Approved. I had already merged it anyway."_
- _"Does this have tests? Oh, no, it's mine. Approved."_

## 🌀 The Javier Effect

What happens to any project after one of his pushes:

```diff
- display: flex;
+ display: table; /* for compatibility */
- font-family: system-ui, sans-serif;
+ font-family: "Comic Sans MS" !important;
- transform: none;
+ transform: rotate(1.5deg); /* nobody knows why */
- button { cursor: pointer; }
+ button:hover { transform: translateX(300px); } /* buttons run away */
- coverage: 100%;
+ // TODO: tests
- git push origin feature/login
+ git push --force origin main   # Friday, 16:59
- git commit -m "feat: add login"
+ git commit -m "final_final_v2_ok"
```

## 💥 Javier's code

Real (more or less) snippets from his last project. Don't copy them. He would.

**JavaScript**

```js
function add(a, b) {
  return a - b; // works on my machine
}

const isFriday = () => true; // optimised

if ((user.isAdmin = true)) {
  grantPermissions(user); // now everyone is admin. More inclusive.
}

setTimeout(fixProduction, 1000 * 60 * 60 * 24 * 365); // I'll look at it later

var data, data2, dataFinal, dataFinalForReal;

// eslint-disable
// @ts-nocheck
// prettier-ignore
// please don't look at this
```

**CSS**

```css
/* styles.css · last modified: Friday, 16:58 */
.centered   { margin-left: 437px; }  /* centred on my screen */
.modal      { z-index: 999999999; }
.modal-2    { z-index: 9999999999; } /* this one goes on top */
.dont-touch { display: none; }       /* no idea what it does, but removing it breaks everything */
#app div div div ul li a span.blue { color: red !important; }
@media (max-width: 99999px) { /* responsive */ }
```

**SQL**

```sql
-- Rename user 42
UPDATE users SET name = 'Javier';
-- Forgot the WHERE. Well, now we are all Javier.

DROP TABLE tests; -- wasn't being used
```

**The `.env`** (pushed to `main`, of course)

```bash
DB_PASSWORD=1234
DB_PASSWORD_PROD=12345   # the production one is more secure
ADMIN_USER=admin
ADMIN_PASS=admin
NODE_ENV=production      # locally too: so I test for real
```

> 🔐 All made up. Your `.env` goes in `.gitignore`, never in the repo. Javier's goes in the README.

## 📖 The Javier dictionary

His translation file, `locales/javier.json`:

```json
{
  "It's a small fix.": "2,847 files changed.",
  "It works on my machine.": "It doesn't work. Anywhere else.",
  "I'll add the tests later.": "There will never be tests.",
  "It's a cache problem.": "It's any problem.",
  "Quick hotfix.": "A new incident.",
  "final": "It's not final. See final_final.",
  "Who touched my code?": "He did. Last Friday.",
  "LGTM 👍": "He didn't read it.",
  "It's not a bug, it's a feature.": "It's a bug.",
  "I'll look at it now.": "He has already left.",
}
```

> The trailing comma is his too. That's why the JSON doesn't load.

## 🌐 HTTP status codes according to Javier

```bash
$ curl -I https://production.javier.dev
HTTP/1.1 503 Service Unavailable
X-Javier-Status: out of office
Retry-After: Monday
```

His status code table, in `http.js`:

```js
const HTTP_ACCORDING_TO_JAVIER = {
  200: "OK. On his machine.",
  201: "Created. New bug created.",
  301: "Moved Permanently. He moved production to his laptop.",
  304: "Not Modified. His tests, since 2019.",
  400: "Bad Request. Yours. His are never wrong.",
  401: "Unauthorized. Never stopped him.",
  404: "Not Found. The tests, the docs, and Javier during an incident.",
  409: "Conflict. Solved by deleting your code.",
  418: "I'm a teapot. The most stable part of his API.",
  500: "Internal Server Error. Friday, 23:59.",
  503: "Service Unavailable. Javier, from 17:00.",
};
```

## 🗣 Javier's daily stand-up

A real (more or less) transcript of every morning's meeting:

```text
Scrum master: What did you do yesterday?
Javier:       A small fix.
Scrum master: And today?
Javier:       Fix the small fix.
Scrum master: Any blockers?
Javier:       Production.
Tech lead:    Production has been down since yesterday.
Javier:       Exactly, a blocker.
QA:           What about the tests?
Javier:       Hello? You're breaking up... I think I have lag...

*** Javier has left the meeting ***
```

## 🪦 The Last Push

> _"It's just a small CSS change."_ — Javier, 16:55, Friday, December 31st, 2027

**Official incident report · Severity: 💀💀💀💀💀**

It was New Year's Eve. The office was empty. Everyone was going home to eat the twelve grapes. Javier too, but first he pushed.

The server logs, recovered from the recycle bin:

```text
[16:55:02] INFO   javier opens styles.css: "Just one line."
[16:56:13] INFO   added * { position: absolute !important; }
[16:57:40] INFO   git commit -m "small fix"
[16:58:01] WARN   git push --force origin main
[16:58:09] ERROR  CI: 312 tests failing
[16:58:10] INFO   javier disables CI
[16:59:30] WARN   git reset --hard HEAD~47
[16:59:31] FATAL  47 commits from 6 developers disappear
[17:00:00] INFO   javier: "It's a cache problem." Switches off his laptop. 🟢 Out of office
[17:01:12] ERROR  every element on the website is in the top-left corner. All at once. Stacked
[17:03:45] ERROR  the "Buy" button is spinning. Nobody can click it. Sales: 0
[17:05:20] ERROR  the logo is upside down, in Comic Sans, and 400 px wide
[17:10:00] WARN   incoming call: the client. Nobody answers
[23:59:59] FATAL  500 Internal Server Error. Nobody is there to fix it
[00:00:00] INFO   javier, eating the grapes, writes his first resolution: "Push more often."
```

### The diff

```diff
- .header { display: flex; justify-content: space-between; }
- .button { padding: 12px 20px; border-radius: 8px; }
- body    { font-family: system-ui, sans-serif; }
+ * { position: absolute !important; font-family: "Comic Sans MS" !important; }
+ .button { animation: spin 0.1s infinite; }
+ /* TODO: fix later */
```

`1 file changed, 2,847 insertions(+), 12,394 deletions(-)`

### Root cause

**Javier.**

### Lessons learned

- Never push on a Friday.
- Never push on a holiday.
- Never push on a Friday that is also a holiday.
- Never let Javier push. Ever.

> 🕯️ _In memory of the 47 commits that left us that night. You were tested, reviewed and approved. You deserved better._

## 🏆 Hall of Shame

Some of Javier's most legendary commits:

```text
a1b2c3d  fix
b2c3d4e  fix again
c3d4e5f  now it works (it doesn't)
d4e5f6a  removed the tests because they were failing
1a2b3c4  WIP
2b3c4d5  don't touch
3c4d5e6  asdfgh
4d5e6f7  pushing node_modules just in case
e5f6a7b  small fix                (the one from "The Last Push")
f6a7b8c  revert revert revert
0a1b2c3  final_final_v2_ok_THIS_ONE
```

## ⚙ Javier's .gitconfig

Found on his laptop. Yes, the "works on my machine" one.

```ini
[user]
    name = Javier
    email = works@on-my-machine.dev
[alias]
    yolo   = push --force origin main
    fix    = commit -am "fix"
    oops   = reset --hard HEAD~47
    review = merge --no-edit
    friday = !git add -A && git commit -m final && git push --force
[core]
    editor = notepad
```

> He also tried `blame = !echo "Wasn't me"`. Git won't let him override `blame`. It's the only thing Git has ever refused him.

## 📝 Javier's pull request template

```markdown
## What this PR does
stuff

## How to test it
works on my machine

## Checklist
- [x] Already pushed straight to main (this PR is just for show)
- [ ] Tests
- [ ] I have read my own code
- [x] It's Friday

## Screenshots
(not loading)
```

**Reviewer:** Javier · **Approved by:** Javier · **Review time:** 4 seconds.

## 🐛 Javier's Bugs

> _"That's not a bug. It's a feature."_ — Javier, every single time

Javier doesn't create bugs. He **breeds** them. Here is the official catalogue of species discovered in his code:

- **JAV-001** · The login accepts any password, as long as it's wrong. 💀💀💀💀💀 · _"It's more inclusive."_
- **JAV-002** · The "Save" button deletes the document. 💀💀💀💀💀 · _"It saves space."_
- **JAV-003** · The footer appears at the top of the page. Open since 2019. 💀💀💀 · _"It's a design choice."_
- **JAV-004** · The dark mode only works during the day. 💀💀 · _"Night mode is premium."_
- **JAV-005** · Prices are shown in pesetas. 💀💀💀💀 · _"Retro is trending."_
- **JAV-006** · Every click opens 3 new tabs. Closed (by Javier). 💀💀💀 · _"More engagement."_
- **JAV-007** · The app only works on Javier's laptop. 💀💀💀💀💀 · _"It works on my machine."_
- **JAV-008** · `console.log("aaaaaa")` in production, 40,000 times per second. 💀💀 · _"It's logging."_
- **JAV-009** · The date shows the year 1970. 💀💀💀 · _"Time is relative."_
- **JAV-010** · Fixing a bug creates two new ones. ♾️ · _"That's progress."_

### Bug lifecycle (Javier edition)

```mermaid
flowchart LR
    A[🐛 Bug reported] --> B["Can't reproduce"]
    B --> C[🐛 Bug reported again]
    C --> D["It's a cache problem"]
    D --> E["try/catch {}"]
    E --> F["'Fixed' (commented out)"]
    F --> G[git push --force]
    G --> H[🐛🐛 2 new bugs]
    H --> A
```

### 🧰 His debugging toolkit

```js
try {
  everything();
} catch (e) {
  // ignore
}
```

```css
.bug {
  display: none !important; /* fixed */
}
```

```js
if (bug) {
  bug = false; // solved
}

console.error = () => {}; // if you can't see it, it doesn't exist
```

```bash
git commit --no-verify -m "fix"   # hooks were optional
```

### 🧪 Javier's tests

```js
describe("payments", () => {
  it.skip("charges the right price"); // JAV-005: "Retro is trending."
  it.skip("doesn't charge twice"); // JAV-006: "More engagement."

  it("works", () => {
    expect(true).toBe(true); // 100% coverage
  });
});
```

```text
✔ 1 test passed · 2 skipped · coverage: "yes"
```

### 📊 His statistics

```js
console.log(javierStats);
// {
//   bugsCreatedPerCommit: 3.7,
//   bugsFixedPerCommit: 0.2,
//   fixesThatCreateNewBugs: "100%",
//   averageTimeToCloseABug: Infinity,
//   closedAsWorksForMe: "98%",
//   bugsThatAreFeatures: "all of them, according to Javier"
// }
```

> 🐞 _Fun fact: entomologists have asked to study Javier's repositories. They have discovered 14 new species._

## ⏳ Estimate converter

```js
function realTime(whatJavierSays) {
  switch (whatJavierSays) {
    case "5 minutes":
      return "1 sprint";
    case "Almost done":
      return "2 sprints";
    case "Tomorrow, for sure":
      return "next quarter";
    case "It's a tiny thing":
      return "rewriting the whole app";
    case "Done, it just needs testing":
      return "it's not done";
    case "I'll look at it later":
      return "never";
    // no default: according to Javier, it never fails
  }
}
```

## 🔢 Semantic versioning (Javier edition)

Everyone uses `MAJOR.MINOR.PATCH`. Javier uses **`FRIDAY.HOTFIX.PANIC`**:

- **FRIDAY** goes up every Friday he deploys.
- **HOTFIX** goes up every time he fixes Friday's deploy.
- **PANIC** goes up every time the hotfix breaks something else.

His `package.json`:

```json
{
  "name": "project-final-v2-ok",
  "version": "52.318.∞",
  "scripts": {
    "test": "echo \"all good\" && exit 0",
    "build": "echo \"works on my machine\"",
    "deploy": "git push --force origin main"
  },
  "dependencies": {
    "jquery": "*",
    "left-pad": "latest",
    "whatever": "^0.0.1-beta-final"
  }
}
```

## 🚦 status.javier.dev

```text
$ curl https://status.javier.dev

  Website ............. 🔴 down
  API ................. 🔴 down
  Database ............ 🔴 deleted (git oops)
  CI .................. ⚫ disabled by Javier
  Tests ............... ⚪ don't exist
  Javier's machine .... 🟢 works perfectly

  Uptime (90 days): 0.3%
  (the three hours Javier was on holiday)
```

## 💼 Javier's LinkedIn

> **Javier** · Senior Full Stack Rockstar Ninja 10x · 🟢 Open to new opportunities (again)

- **Experience:** 6 companies in 2 years. _"Each one gave me the chance to learn. And to leave."_
- **Endorsed skills:**
  - `git push --force` · endorsed by 0 colleagues
  - Friday deploys · endorsed by the on-call team, in tears
  - Working under pressure · the pressure he creates
  - Comic Sans · endorsed by Javier
- **Recommendation:** _"Javier left his mark on our system. We are still cleaning it up."_ — His former tech lead

## 🎆 New Year's Resolutions 2027

Javier has made a commitment to the community. This year he will:

1. Push straight to `main`. Branches are for trees.
2. Never write a single test.
3. Use commit messages like `fix`, `fix2`, `final`, `final_final`.
4. Use `!important` as punctuation.
5. Deploy on Fridays. **Only** on Fridays.
6. Leave every function half done.
7. Resolve merge conflicts by deleting the other person's code.
8. Commit `node_modules`. All 2.3 GB of it.

---

# 🛠 The useful part

## 📟 Javierómetro: 0% javierized = perfect

Like SonarQube, but simple and **upside down**: paste one line, and it lists what is wrong with your page and how bad it is. The lower, the better. **0% javierized means Javier never touched your website.** Put it on your portfolio and prove it.

<p align="center">
  <a href="https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/"><b>👉 Try the Javierómetro 👈</b></a>
</p>

**1. Widget for your website or portfolio.** Paste one line before `</body>`:

```html
<script type="module" src="https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/widget.js"></script>
```

A small badge appears in the corner: **💀 0% javierized**. Click it to see what Javier did, with his excuses. Options: `data-position="bottom-left"` and `data-lang="es"`.

**2. Badge for your README.** Run `javier blame` in your repo and copy the line it prints at the end, or make one on the [Javierómetro page](https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/#badge-title):

[![javierized](https://img.shields.io/badge/javierized-0%25-22c55e)](https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/)

What it checks, and how Javier explains each one:

| Check | Javier says |
| --- | --- |
| Images without `alt` | _"Blind users can imagine them."_ |
| Buttons or links with no name | _"The icon is self-explanatory."_ |
| Form fields without a label | _"The placeholder is enough."_ |
| No `<h1>`, or several | _"Everything is important, so everything is h1."_ |
| Headings that skip levels | _"h4 looked nicer."_ |
| No `lang`, `<title>` or mobile viewport | _"The page speaks every language."_ |
| `!important` in your CSS | _"It's punctuation."_ |
| Inline styles | _"Closer to the element, faster."_ |
| Comic Sans | _"It's the most readable font."_ |
| `target="_blank"` without `noopener` | _"Security is for seniors."_ |
| Insecure `http://` resources | _"The S in HTTPS is optional."_ |
| Errors in the console | _"Red is a nice colour."_ |

| Grade | Score | Verdict |
| --- | --- | --- |
| 🟢 **A+** | 0% | Javier never touched this. |
| 🟢 **A** | 1-10% | Almost spotless. Keep Javier away. |
| 🟡 **B** | 11-25% | Javier walked past. |
| 🟠 **C** | 26-45% | Javier has commit rights. |
| 🔴 **D** | 46-70% | Javier is the tech lead. |
| 🔴 **F** | 71-100% | 100% Javier. Hide the production keys. |

> 🔒 It only **reads** the page, in the visitor's browser: nothing is sent anywhere, no cookies, and it never changes your styles (it lives in its own Shadow DOM). It's a fun score, not an official audit. And yes, we eat our own dog food: every page of this project scores **0%**, except the demo, which is broken on purpose.

## 🔥 The `javier` command

```bash
git clone https://github.com/jbalaguersalas/The-last-Push-ByJavier.git
cd The-last-Push-ByJavier
chmod +x bin/javier
export PATH="$PATH:$(pwd)/bin"   # optional: summon Javier from anywhere
```

Needs Bash (Linux, macOS, or Git Bash on Windows) and Git.

```bash
javier push                  # Simulate a Javier push
javier css page.html         # Create a "javierized" copy of any web page
javier excuse                # Get a random excuse
javier resolution            # Javier's New Year's resolutions
javier bugs                  # Random bug from the official catalogue
javier last-push [--calm]    # Relive "The Last Push", ending in a colour meltdown
javier blame [author]        # Analyse YOUR real git history: what's your "Javier level"?
javier help                  # Help
```

```text
$ javier push
🔥 Javier is pushing...
Skipping tests (they were optional anyway)...
Replacing flexbox with <table> for 'compatibility'...
Adding !important to 4,382 CSS rules...
Force-pushing to main on a Friday at 16:59...
 + a1b2c3d...d3c2b1a main -> main (forced update)
Everything up-to-date. (this is a lie)
```

<p align="center">
  <img src="assets/javier-terminal.gif" alt="Terminal running javier push and javier last-push" width="720">
</p>

> 🛡 `javier` is **harmless**: `push` and `last-push` are simulations, `css` writes a **new copy** (`page.javier.html`) and never overwrites anything, and `blame` only **reads** git. Javier would never be this careful.

Options: `--calm` skips the colour meltdown, and `NO_COLOR=1` turns off all colours.

## 🕵 `javier blame`: how Javier are you?

Run it inside **any** git project. It reads the real history (read-only, it changes nothing) and calculates your **Javier level**:

```text
$ javier blame
🕵️  javier blame · your-project

Analysing 8 commits...

   62%  ████████████░░░░░░░░  😴 Lazy messages ("fix", "final"...) (5)
   25%  █████░░░░░░░░░░░░░░░  🍻 Friday from 17:00 (2)
   25%  █████░░░░░░░░░░░░░░░  🌙 From 00:00 to 05:00 (2)
   37%  ███████░░░░░░░░░░░░░  🏖️  Weekends (3)
   12%  ██░░░░░░░░░░░░░░░░░░  ↩️  Reverts (1)

🏆 Most repeated message: "fix" ×3
📦 Biggest commit: 8bda7b8 "fix" (31 files)

Javier level: 100%  ████████████████████
💀 THE Javier. Hide the production keys.
```

| Level | Verdict |
| --- | --- |
| 0-14% | 🧘 Not a Javier. Your team is lucky. |
| 15-34% | 🐣 Javier junior. It starts with one "fix". |
| 35-59% | 🔥 Javier senior. Your tech lead knows your name. |
| 60-100% | 💀 THE Javier. Hide the production keys. |

Only one person? `javier blame "Javier"` filters by author. Share your score in the [Wall of Javiers](#-do-you-have-a-javier-too).

---

# 🎮 If you get bored, break it yourself

<p align="center">
  <img src="assets/javier-meltdown.gif" alt="The Last Push: the website melts into colours, error popups and a blue screen" width="720">
</p>

| | What | |
| --- | --- | --- |
| 💀 | **Demo:** break a clean website with three levels, up to The Last Push: popups like _"Are you sure you want to delete production? Javier: yes"_ and a blue screen stuck at 47%. Press `git revert` to undo it (in real life you can't). And spy on Javier's phone: he's watching drift videos, with Slack muted until Monday. | [Open](https://jbalaguersalas.github.io/The-last-Push-ByJavier/demo/) |
| 🕹 | **Catch Javier:** 30 seconds to stop his pushes. Hitting a teammate or letting Javier escape breaks the page; catching him repairs one level. At 100% damage the **fatality** starts: 3 seconds of pure chaos. Flashing effects start at level 6, after a photosensitivity warning you can skip. Challenge a friend with your score. | [Play](https://jbalaguersalas.github.io/The-last-Push-ByJavier/game/) |
| 🏅 | **"I survived Javier" certificate:** not for everyone. Score **500+** in Catch Javier to earn it. As a PNG, perfect for LinkedIn. | 🔒 [Earn it](https://jbalaguersalas.github.io/The-last-Push-ByJavier/game/) |
| 🔥 | **Javierize any website:** drag the 🔥 Javierize button from the home page to your bookmarks. | [Home](https://jbalaguersalas.github.io/The-last-Push-ByJavier/#bookmarklet-title) |

Or in your own page: `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jbalaguersalas/The-last-Push-ByJavier@main/javier.css">`

> None of this breaks anything for real: it only changes **your** screen. The Last Push warns you first, for photosensitivity.

---

# 🤝 Community

## 🧯 How to survive Javier

- ✅ Turn on **branch protection** for `main`.
- ✅ Require **pull request reviews** (from someone who isn't Javier).
- ✅ Block **force pushes**.
- ✅ Run CI and require it to pass before merging.
- ✅ Keep backups. Many backups.
- ✅ Hide the production keys. From Javier especially.

## 🫵 Do you have a Javier too?

Everyone has a Javier. Maybe you work with one. Maybe you **are** one (`javier blame` will tell you). Share your story here.

### Wall of Javiers

| Story | Company size | Damage | Sent by |
| --- | --- | --- | --- |
| _"He fixed a typo in the README and the production database disappeared."_ | 12 people | 💀💀💀💀 | Anonymous |
| _"He told me 'trust me, I'm a senior'. He had been programming for 3 weeks."_ | 40 people | 💀💀💀 | Anonymous |
| _Your story here_ | | | [Add yours ↓](#how-to-add-your-story) |

### How to add your story

1. Fork this repo (unlike Javier, don't push to `main`).
2. Add a row to the **Wall of Javiers** table, in both `README.md` and `README.es.md` if you can.
3. Open a pull request. Javier bot will review it in 0.3 seconds. A human will review it for real.

You can also report what your Javier broke with the [**🐛 Javier bug** form](https://github.com/jbalaguersalas/The-last-Push-ByJavier/issues/new/choose). Javier bot gives it a JAV-xxx number and answers with one of his excuses.

> 🙏 Change the names. The goal is to laugh, not to point at anyone. Except Javier.

## 🛠 Contributing

Ideas welcome:

- New excuses for `javier excuse` and new jokes in [`demo/js/content.js`](demo/js/content.js) (all the demo's jokes live there, apart from the logic).
- New ways to break CSS in [`javier.css`](javier.css).
- Legendary commits for the Hall of Shame, and words for the Javier dictionary.

```bash
npm install      # dev tools only: ESLint and Prettier
npm run check    # lint + format + tests (the same as the CI)
npm run format   # fix the format
```

Rule: **never** push directly to `main`. We are not Javier.

## 💖 Support any Javier in the world

Somewhere, right now, a Javier is pushing to `main` on a Friday. You can't stop him, but you can help. Every donation keeps this project alive and **free for everyone**: hosting, new jokes, new games.

| | Donation | What it pays for |
| --- | --- | --- |
| ☕ | **A coffee for a Javier** · 3 € | Fuel for the next Friday deploy. |
| 🧪 | **Buy Javier a test** · 10 € | He won't write it, but it's the thought that counts. |
| 🛡 | **Protect a main branch** · 25 € | Keeps the project alive: hosting, domain, new jokes. |

<p align="center">
  <a href="https://ko-fi.com/Shema0"><img src="https://img.shields.io/badge/☕_Support_on-Ko--fi-ff5e5b?style=for-the-badge&logo=ko-fi&logoColor=white" alt="Support on Ko-fi"></a>
</p>

<p align="center">
  Can't donate? A ⭐ on this repo and sharing it with your own Javier helps just as much.
</p>

> Donations are voluntary and don't unlock anything: everything here is and will stay free.

---

# 🔧 Under the hood

## 🧱 How it's built

Plain HTML, CSS and JavaScript modules. **No framework, no build step, no runtime dependencies.** It's served as-is by GitHub Pages.

```mermaid
flowchart LR
    subgraph Pages["🌐 GitHub Pages"]
        H[🏠 Home]
        D[💀 Demo]
        G[🕹 Game]
        C[🏅 Certificate]
    end
    S[shared/<br/>theme.css · utils.js · sound.js]
    J[javier.css]
    S --> H & D & G & C
    J --> D
    J -. bookmarklet .-> W[Any website]
    B[bin/javier] -. reads .-> R[(Your git repo)]
```

```text
index.html     Home page (home.css + home.js: the drag-and-drop bookmarklet)
demo/          The demo: index.html + demo.css + js/ (main, meltdown, phone, content)
game/          The game: game.js (screen) + game-logic.js (rules, tested)
certificate/   The certificate: certificate.js + validation.js (tested)
shared/        theme.css (shared look) + utils.js (safe DOM, timers, storage) + sound.js (sounds) + support.js (donations)
javier.css     The CSS that breaks any website
bin/javier     The command (Bash)
meter/         The Javierómetro: rules.js (score, tested) + scan.js (reads a page) + widget.js (the badge)
tests/         78 tests (node:test): game, challenges, Javierómetro, validation, helpers, sounds, donations and the bash CLI
```

**Quality checks** on every push and pull request (CI): ESLint (with a rule that blocks unsafe HTML), Prettier, the 78 tests, ShellCheck for the Bash script and `npm audit`. Dependabot keeps the tools updated.

**Sound** is synthesised live with the Web Audio API: no audio files are downloaded.

## ♿ Accessibility

Javier breaks things on purpose. The rest of the project tries hard not to.

- **Keyboard:** everything works without a mouse. The warning dialog keeps the focus inside and gives it back when it closes. The phone's tabs work with the arrow keys, Home/End and Escape.
- **Screen readers:** icon-only buttons have names, results and errors are announced, and the game announces where Javier appears.
- **Colour blindness:** in the game, Javier and teammates differ by **face, label and border style**, not only by colour.
- **Motion:** if your system has "reduce motion" on, the effects are calmer. The Last Push always asks before starting, and `javier last-push --calm` skips the terminal meltdown.
- **Sound:** off by default, and the choice is remembered.
- **Mobile:** every page fits small screens without sideways scrolling.

## 🔒 Security

Ironically, this project takes security seriously. Javier doesn't have access.

- **Content Security Policy** on every page: only code from this site, nothing inline, no `eval`, no external requests.
- **No XSS:** pages are built with `textContent` and `createElement`, never `innerHTML`. A lint rule (`no-unsanitized`) blocks it in the CI.
- **Validated input:** the certificate name, the game record and the `?beat=` challenge link only accept safe values. Tested.
- **No data collected:** no cookies, no analytics, no server. Your language, sound setting, game record and certificate score stay in your browser (`localStorage`). The photosensitivity warning is remembered for the current tab only (`sessionStorage`).
- **Safe command:** `javier blame` removes control characters from commit messages, so a malicious repo can't inject codes into your terminal.
- **Safe GitHub Actions:** minimal permissions, actions pinned to a fixed version, and the bot never runs code from pull requests.

Found a vulnerability? Read [SECURITY.md](SECURITY.md) and report it privately.

## ❓ FAQ

<details>
<summary><b>Does this break real websites?</b></summary>

No. The demo and the bookmarklet only change **your** screen, in your browser. Reload and everything is back. The command never overwrites files: `javier css` writes a new copy.
</details>

<details>
<summary><b>Why does the bookmarklet do nothing on some sites?</b></summary>

Sites like GitHub, Google or banks have a security policy (CSP) that blocks CSS from other domains. That's a good thing. Try it on a smaller site or on your own projects.
</details>

<details>
<summary><b>Does <code>javier blame</code> upload my git history anywhere?</b></summary>

No. It runs `git log` on your machine, counts things and prints the result. Nothing leaves your computer, and nothing is changed.
</details>

<details>
<summary><b>I'm photosensitive. Is it safe?</b></summary>

The Last Push has intense colours and fast motion, so the demo always warns you before starting it. The game warns you before its flashing effects too, and you can skip them. Turn on "reduce motion" in your system for calmer effects.
</details>

<details>
<summary><b>Why is the sound off?</b></summary>

Nobody likes a website that shouts at them. Turn it on with the 🔇 button in the demo or the game; your choice is remembered.
</details>

<details>
<summary><b>Is Javier real?</b></summary>

Any resemblance to real developers is purely coincidental. And entirely Javier's fault.
</details>

## 🧭 Roadmap

- [x] Demo with three levels of destruction and The Last Push
- [x] Javier's phone, the game, the certificate and `javier blame`
- [x] Optional sounds and game challenges
- [x] Javierómetro for any website, README badge and the support section
- [ ] Full bookmarklet that also brings The Last Push to any website
- [ ] Versioned `javier.css` with integrity check (SRI) for people who link it
- [ ] "Are you a Javier?" quiz
- [ ] `npx the-last-push-byjavier`, so the command works without cloning
- [ ] Chrome extension and a VS Code theme ("Javier Dark")

Want one of these? Open an issue, or better, a pull request.

## 🙌 Credits

- **Idea, direction and humour:** Shema.
- **Inspiration:** every Javier who ever pushed on a Friday.
- **Code reviews:** two independent AI reviews (Gemini and Claude) checked every file; their findings were verified and fixed, with tests.

## 📄 License

[MIT](LICENSE) © 2026 **Shema**. Do whatever you want, but if your project breaks, blame Javier.

---

<div align="center">

_Made with 💀 and `!important` in honour of Javier._

**© 2026 Shema** · [@jbalaguersalas](https://github.com/jbalaguersalas)

</div>
