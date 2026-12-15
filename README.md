# Web development reference database

[![CI](https://github.com/ChewBaccaYeti/JavaScript/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ChewBaccaYeti/JavaScript/actions/workflows/ci.yml)
[![CodeQL](https://github.com/ChewBaccaYeti/JavaScript/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/ChewBaccaYeti/JavaScript/actions/workflows/codeql.yml)
[![Node](https://img.shields.io/badge/node-20%20%7C%2022-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![Python](https://img.shields.io/badge/python-3.11-3776AB?logo=python&logoColor=white)](https://www.python.org)
[![Prettier](https://img.shields.io/badge/code_style-prettier-F7B93E?logo=prettier&logoColor=black)](https://prettier.io)
[![License: ISC](https://img.shields.io/badge/license-ISC-blue.svg)](https://opensource.org/licenses/ISC)

Personal web field and hand-written reference database. Not one app but a
collection of independent modules exploring the language and the Node ecosystem,
plus **39 classic algorithms implemented twice** (JavaScript and Python).

The `js_practices/` topic folders follow a fixed house style: one named function
per concept, an immediate call so the file runs standalone, and bilingual
comments.

## Table of contents

-   [Quick start](#quick-start)
-   [Repository map](#repository-map)
-   [`js_practices/` — language reference](#js_practices--language-reference)
-   [`algorithms/` — JS + Python pairs](#algorithms--js--python-pairs)
-   [`nested_projects/` — larger projects](#nested_projects--larger-projects)
-   [`tasks/` — front-end exercises](#tasks--front-end-exercises)
-   [Mermaid diagrams](#mermaid-diagrams)
-   [Tests](#tests)
-   [Tooling & config](#tooling--config)
-   [CI / DevOps](#ci--devops)
-   [Known issues](#known-issues)
-   [Docs](#docs)

## Quick start

```bash
git clone https://github.com/ChewBaccaYeti/JavaScript.git
cd JavaScript
npm install

# Python side (algorithms/ pairs)
python -m venv venv311 && source venv311/Scripts/activate   # Windows Git Bash
pip install -r requirements.txt pytest ruff
```

Nothing needs a build step. Every reference file is directly runnable:

```bash
node js_practices/Scripts/Arrays.js          # array methods catalog
node algorithms/sorting/quick.js             # quicksort + example run
python algorithms/graph/dijkstra.py          # the Python pair
npx ts-node nested_projects/Pipe/Pipeline.ts # .ts via ts-node
```

Browser exercises are plain `index.html` files — open them directly, no server
needed:

```text
js_practices/browser/dom/index.html
js_practices/browser/events/index.html
js_practices/browser/delegation/index.html
js_practices/browser/lazy-load/index.html
algorithms/visualization/index.html          # D3 algorithm visualiser
```

### npm scripts

| Script                 | What it does                                                |
| ---------------------- | ----------------------------------------------------------- |
| `npm test`             | Jest across the repository test files                       |
| `npm run test:watch`   | Same, in watch mode                                         |
| `npm run format`       | Prettier `--write` over everything not in `.prettierignore` |
| `npm run format:check` | Prettier `--check` — the CI gate                            |
| `npm run typecheck`    | `tsc --noEmit` over `tsconfig.check.json`                   |
| `npm run algo:test`    | Jest, algorithms only (own config)                          |
| `npm run algo:pytest`  | pytest, `algorithms/tests/python`                           |
| `npm run loops`        | nodemon `js_practices/Scripts/loops/Loops.js`               |
| `npm run loop_exer`    | nodemon `js_practices/Scripts/loops/doWhileFor_break-continue.js` |
| `npm run pipe`         | nodemon `nested_projects/Pipe/Pipeline.js`                  |
| `npm run transporter`  | nodemon `nested_projects/nodemailer/transporter.js`         |
| `npm run venv`         | Interactive Bash shell with `venv311` active; run `exit` to leave |
| `npm run readme:structure` | Refreshes the `ls -l` and `tree` block in this README       |

Run one test file: `npx jest <path>` or `npx jest --testPathPattern=<pattern>`.

## Repository map

```mermaid
flowchart LR
    root(("JavaScript<br/>repo"))

    root --> practices["js_practices/<br/>language reference"]
    root --> algos["algorithms/<br/>JS + Python pairs"]
    root --> nested["nested_projects/<br/>Node &amp; tooling apps"]
    root --> tasks["tasks/<br/>front-end exercises"]
    root --> ci[".github/<br/>CI, CodeQL, Dependabot"]

    practices --> scripts["Scripts/<br/>core topic catalog"]
    practices --> oop["classes/ prototypes/<br/>this/ objects/"]
    practices --> fns["callback_closures/<br/>arrays/ quests/"]
    practices --> dom["browser/<br/>dom/ events/<br/>delegation/ lazy-load/"]
    practices --> apps["apps/<br/>12 demo apps"]

    algos --> sortsearch["sorting/ searching/<br/>math/ strings/"]
    algos --> advanced["graph/ dp/"]
    algos --> ds["data_structures/<br/>+ .mmd diagrams"]
    algos --> viz["visualization/<br/>D3 visualiser"]
    algos --> atests["tests/<br/>jest + pytest"]

    nested --> servers["mongoose/JWT_token/<br/>multer/"]
    nested --> tooling["Pipe/<br/>nodemailer/"]
    nested --> browser["scrollLodash/"]

    classDef ref fill:#0d1b2a,stroke:#4dd0e1,color:#d7e6ef
    classDef algo fill:#1a1408,stroke:#ffb03b,color:#ffb03b
    classDef proj fill:#101a12,stroke:#7bc96f,color:#c8e6c9
    classDef ops fill:#1a1428,stroke:#b47cff,color:#d9c8ff

    class practices,scripts,oop,fns,dom,apps ref
    class algos,sortsearch,advanced,ds,viz,atests algo
    class nested,servers,tooling,browser,tasks proj
    class ci ops
```

| Directory          | What it is                                                                 |
| ------------------ | -------------------------------------------------------------------------- |
| `js_practices/`    | The core reference: topic folders + browser exercises + `apps/` demo apps  |
| `algorithms/`      | 39 interview algorithms, each in JavaScript **and** Python                 |
| `nested_projects/` | Larger self-contained Node/tooling projects                                |
| `tasks/`           | Standalone front-end task exercises (`task_1`..`task_4`), some with Parcel |
| `.github/`         | Workflows, CODEOWNERS, Dependabot, issue/PR templates                      |

## `js_practices/` — language reference

The curated topic files. **When adding examples, match the existing style:**
named function per concept, immediate call, RU/EN comments, and a checklist of
covered methods at the bottom where one is present.

### Core catalog — `Scripts/`

| File                    | Topic                                                                                           |
| ----------------------- | ----------------------------------------------------------------------------------------------- |
| `Scripts/Arrays.js`     | Array methods: access, mutate, iterate, search, immutable copies, statics                       |
| `Scripts/Objects.js`    | `Object.*` statics, descriptors, prototypes, freeze/seal, shallow clone vs `structuredClone`    |
| `Scripts/DataTypes.js`  | Primitives, `typeof`, coercion, `==` vs `===`, falsy, `?.` / `??`, symbols                      |
| `Scripts/Variables.js`  | `var`/`let`/`const`/`using` — scope, hoisting/TDZ, loop trap, `Symbol.dispose`                  |
| `Scripts/Math.js`       | `Math.*` — trig/log, rounding, `max`/`min`/`sqrt`/`sign`/`trunc`/`hypot`, constants             |
| `Scripts/Recursion.js`  | Factorial, fibonacci, memoization, iterative form, tree/nested recursion                        |
| `Scripts/Callback.js`   | Callbacks and error-first async chains                                                          |
| `Scripts/Middleware.js` | The middleware pattern                                                                          |
| `Scripts/Strings.js`    | String methods — case, trim, slice/substring, split/join, replace, template literals            |
| `Scripts/fCC-notes.js`  | freeCodeCamp running notes                                                                      |
| `Scripts/functions/`    | Declarations vs expressions, hoisting, arrow fns, rest/default params, spread, IIFE             |
| `Scripts/loops/`        | for / while / do-while / for-in / for-of / Set+Map iteration / switch / break-continue / labels |

Browser dialogs live in `Scripts/alert_prompt_confirm.js`. Loop counters and the
multiplication-table example live in `Scripts/loops/` with the other loop lessons.

### Topic folders

| Path                      | Topic                                                                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `arrays/array_methods/`   | Iteration methods in depth — `forEach`, `map`, `filter`, `find`, `every`/`some`, `reduce`, `sort`, `flat`, chaining, lodash    |
| `arrays/arrays_examples/` | 10 applied array exercises (payments, slug, register, cards, …)                                                                |
| `objects/`                | Creation, methods, iteration, applied examples (friends, cart, spread, destructuring, markup) + `exercises/` + `00-lecture.js` |
| `classes/`                | `class` syntax, `extends`/`super`/`instanceof`, OOP, `new`, getters/setters, private `#` (+ `00-lecture.js`)                   |
| `prototypes/`             | Prototype chain, constructor functions, `Object.create`, `__proto__`                                                           |
| `this/`                   | Binding rules, method vs standalone, `call`/`apply`/`bind`, arrow lexical `this`                                               |
| `callback_closures/`      | Callbacks, closures (factories, private state, currying, counter, `var`/`let` loop trap), arrow fns (+ `00-lecture.js`)        |
| `browser/`                | DOM / events / delegation / lazy-load exercises, each driven by `index.html` with `css/`, `js/` siblings                       |
| `quests/`                 | Small algorithm challenges (`largest_triangle`, `roman-numerals`, `sum_of_nums`)                                               |

### `js_practices/apps/` — demo apps

Most use **Parcel** and carry their own `package.json` — `cd` in and
`npm install && npm start`.

| App             | Stack / point                                   | Own `package.json` |
| --------------- | ----------------------------------------------- | ------------------ |
| `CRUD`          | json-server backend, full CRUD cycle            | ✅                 |
| `async-await`   | json-server, `async`/`await` over the same API  | ✅                 |
| `async`         | Async patterns                                  | ✅                 |
| `promises`      | Promise chains, Bootstrap UI                    | ✅                 |
| `http-requests` | `fetch` / XHR comparison                        | ✅                 |
| `localStorage`  | Persistence in the browser                      | ✅                 |
| `pagination`    | Client-side paging                              | ✅                 |
| `npm`           | Express + Joi, includes `src/jest/sum.test.js`  | ✅                 |
| `webpack`       | Webpack + SASS build                            | ✅                 |
| `colorPalette`  | Palette generator, no build tool                | ❌                 |
| `crewings`      | Email scraping/filtering (puppeteer, tesseract) | ❌                 |
| `football-game` | Small game loop                                 | ❌                 |

## `algorithms/` — JS + Python pairs

Every algorithm exists twice, with matching structure: heavy RU/EN comments,
Big-O in the header, edge cases, and an example run at the bottom. Full
complexity tables live in **[`algorithms/README.md`](algorithms/README.md)**.

| Category           | Count | Algorithms                                                        |
| ------------------ | ----- | ----------------------------------------------------------------- |
| `sorting/`         | 8     | bubble, selection, insertion, merge, quick, heap, counting, radix |
| `searching/`       | 5     | linear, binary, jump, interpolation, exponential                  |
| `math/`            | 6     | factorial, fibonacci, gcd/lcm, sieve, fast power, prime check     |
| `graph/`           | 6     | BFS, DFS, Dijkstra, Bellman-Ford, Kruskal, topological sort       |
| `dp/`              | 5     | knapsack, LCS, LIS, coin change, edit distance                    |
| `strings/`         | 3     | KMP, Rabin-Karp, Z-algorithm                                      |
| `data_structures/` | 6     | stack, queue, linked list, binary tree, trie, union-find          |

`algorithms/visualization/` is a D3 v7 single-page visualiser (`index.html`)
that animates the binary search tree and linked list; more structures are
slotted in as they get built.

```bash
node algorithms/sorting/merge.js
python algorithms/dp/knapsack.py
npm run algo:test      # Jest over algorithms/tests/js
npm run algo:pytest    # pytest over algorithms/tests/python
```

## `nested_projects/` — larger projects

| Dir             | Stack / what it demonstrates                                           |
| --------------- | ---------------------------------------------------------------------- |
| `mongoose/`     | Express + MongoDB REST API, split `api` / `controller` / `service`     |
| `JWT_token/`    | JWT auth with `passport-jwt`, `api/` + `config/`                       |
| `nodemailer/`   | Email via nodemailer + SendGrid + Handlebars views, own `package.json` |
| `multer/`       | File upload handling                                                   |
| `Pipe/`         | Data pipeline over SWAPI, JS + TS, own `package.json` and Jest suite   |
| `scrollLodash/` | Throttled scroll with lodash                                           |

## `tasks/` — front-end exercises

| Task     | Contents                                                         | Build  |
| -------- | ---------------------------------------------------------------- | ------ |
| `task_1` | `index.html` + `css/` + `js/`                                    | none   |
| `task_2` | Gallery and lightbox exercises                                   | none   |
| `task_3` | Vimeo player, feedback form, simplelightbox gallery              | Parcel |
| `task_4` | Colour switcher, timer (flatpickr), promise generator (notiflix) | Parcel |

`task_3` and `task_4` build with `--public-url /JavaScript/`, i.e. they were
written to deploy under the repo's GitHub Pages path.

## Structure & Architecture

The repository is a learning archive, not one deployable application. Keep each
topic or demo in its owning folder. Nested apps keep their own manifests when
they have independent dependencies.

<!-- BEGIN GENERATED STRUCTURE -->

### Root listing

```text
$ ls -l | grep -Ev " (README[.]md|understood[.]md|node_modules|venv311|venv|[.]venv|env|dist|build|coverage)$"
total 1592
-rw-r--r--@  1 venedyktmitishov  staff   13935 Dec 12 23:51 CLAUDE.md
-rw-r--r--@  1 venedyktmitishov  staff    1654 Oct 20 16:09 SECURITY.md
drwxr-xr-x@ 13 venedyktmitishov  staff     416 Dec 12 18:44 algorithms
drwxr-xr-x@ 10 venedyktmitishov  staff     320 Dec 11 15:21 assets
-rw-r--r--@  1 venedyktmitishov  staff     204 Oct 20 16:16 babel.config.json
drwxr-xr-x@  4 venedyktmitishov  staff     128 Dec 12 18:44 codewars
-rw-r--r--@  1 venedyktmitishov  staff    9175 Dec 12 18:44 data.json
-rw-r--r--@  1 venedyktmitishov  staff   37879 Dec 12 18:44 index.html
-rw-r--r--@  1 venedyktmitishov  staff   57699 Dec 12 18:44 index.js
drwxr-xr-x@ 14 venedyktmitishov  staff     448 Dec 12 23:35 js_practices
-rw-r--r--@  1 venedyktmitishov  staff   13418 Dec  5 23:33 main.py
drwxr-xr-x   8 venedyktmitishov  staff     256 Nov 11 22:25 nested_projects
-rw-r--r--@  1 venedyktmitishov  staff     464 Oct 20 16:16 nodemon.json
-rw-r--r--@  1 venedyktmitishov  staff  543174 Dec 12 23:35 package-lock.json
-rw-r--r--@  1 venedyktmitishov  staff    2656 Dec 12 23:48 package.json
drwxr-xr-x@ 11 venedyktmitishov  staff     352 Dec 12 17:33 py_practices
-rw-r--r--@  1 venedyktmitishov  staff     900 Nov 12 16:24 pyproject.toml
-rw-r--r--@  1 venedyktmitishov  staff     147 Nov 18 16:27 requirements.in
-rw-r--r--@  1 venedyktmitishov  staff    1585 Nov 17 19:25 requirements.txt
drwxr-xr-x@  5 venedyktmitishov  staff     160 Dec 12 23:48 scripts
-rw-r--r--@  1 venedyktmitishov  staff    4882 Dec 12 18:44 styles.css
drwxr-xr-x@  6 venedyktmitishov  staff     192 Mar  5  2026 tasks
-rw-r--r--@  1 venedyktmitishov  staff     251 Dec 12 23:38 tsconfig.check.json
-rw-r--r--@  1 venedyktmitishov  staff   12392 Aug 12 14:29 tsconfig.json
-rwxr-xr-x@  1 venedyktmitishov  staff      41 Dec 12 23:49 venv.sh
```

### Repository tree

```text
$ tree -a -L 3 -I '.git|node_modules|venv311|.venv|venv|env|__pycache__|.pytest_cache|.mypy_cache|.ruff_cache|.DS_Store|.env|.claude|.idea|.vscode|.cache|.parcel-cache|dist|build|coverage|understood.md'
.
├── .browserslistrc
├── .githooks
│   └── pre-commit
├── .github
│   ├── CODEOWNERS
│   ├── ISSUE_TEMPLATE
│   │   ├── bug_report.yml
│   │   ├── config.yml
│   │   └── new_reference.yml
│   ├── dependabot.yml
│   ├── pull_request_template.md
│   └── workflows
│       ├── ci.yml
│       └── codeql.yml
├── .gitignore
├── .markdownlint.jsonc
├── .postman
│   └── resources.yaml
├── .prettierignore
├── .prettierrc.json
├── CLAUDE.md
├── README.md
├── SECURITY.md
├── algorithms
│   ├── README.md
│   ├── data_structures
│   │   ├── binary_tree.js
│   │   ├── binary_tree.mmd
│   │   ├── binary_tree.py
│   │   ├── linked_list.js
│   │   ├── linked_list.mmd
│   │   ├── linked_list.py
│   │   ├── queue.js
│   │   ├── queue.mmd
│   │   ├── queue.py
│   │   ├── stack.js
│   │   ├── stack.mmd
│   │   ├── stack.py
│   │   ├── trie.js
│   │   ├── trie.mmd
│   │   ├── trie.py
│   │   ├── union_find.js
│   │   ├── union_find.mmd
│   │   └── union_find.py
│   ├── docs
│   │   └── superpowers
│   ├── dp
│   │   ├── coin_change.js
│   │   ├── coin_change.py
│   │   ├── edit_distance.js
│   │   ├── edit_distance.py
│   │   ├── knapsack.js
│   │   ├── knapsack.py
│   │   ├── lcs.js
│   │   ├── lcs.py
│   │   ├── lis.js
│   │   └── lis.py
│   ├── graph
│   │   ├── bellman_ford.js
│   │   ├── bellman_ford.py
│   │   ├── bfs.js
│   │   ├── bfs.py
│   │   ├── dfs.js
│   │   ├── dfs.py
│   │   ├── dijkstra.js
│   │   ├── dijkstra.py
│   │   ├── kruskal.js
│   │   ├── kruskal.py
│   │   ├── topological.js
│   │   └── topological.py
│   ├── math
│   │   ├── factorial.js
│   │   ├── factorial.py
│   │   ├── fast_power.js
│   │   ├── fast_power.py
│   │   ├── fibonacci.js
│   │   ├── fibonacci.py
│   │   ├── gcd_lcm.js
│   │   ├── gcd_lcm.py
│   │   ├── prime.js
│   │   ├── prime.py
│   │   ├── sieve.js
│   │   └── sieve.py
│   ├── searching
│   │   ├── binary.js
│   │   ├── binary.py
│   │   ├── exponential.js
│   │   ├── exponential.py
│   │   ├── interpolation.js
│   │   ├── interpolation.py
│   │   ├── jump.js
│   │   ├── jump.py
│   │   ├── linear.js
│   │   └── linear.py
│   ├── sorting
│   │   ├── bubble.js
│   │   ├── bubble.py
│   │   ├── counting.js
│   │   ├── counting.py
│   │   ├── heap.js
│   │   ├── heap.py
│   │   ├── insertion.js
│   │   ├── insertion.py
│   │   ├── merge.js
│   │   ├── merge.py
│   │   ├── quick.js
│   │   ├── quick.py
│   │   ├── radix.js
│   │   ├── radix.py
│   │   ├── selection.js
│   │   └── selection.py
│   ├── strings
│   │   ├── kmp.js
│   │   ├── kmp.py
│   │   ├── rabin_karp.js
│   │   ├── rabin_karp.py
│   │   ├── z_algorithm.js
│   │   └── z_algorithm.py
│   ├── tests
│   │   ├── README.md
│   │   ├── js
│   │   └── python
│   └── visualization
│       ├── binary_tree.js
│       ├── bubble_sort.js
│       ├── index.html
│       ├── insertion_sort.js
│       ├── linked_list.js
│       ├── navigation.js
│       ├── selection_sort.js
│       └── styles.css
├── assets
│   ├── Big_O.png
│   ├── Binary_tree.png
│   ├── SOLID.png
│   ├── SQL_JOINS.jpg
│   ├── _.jpeg
│   ├── bonk.mp3
│   └── fonts
│       └── ds_digital
├── babel.config.json
├── codewars
│   ├── codewars.js
│   └── codewars.py
├── data.json
├── index.html
├── index.js
├── js_practices
│   ├── MathUtils.js
│   ├── Scripts
│   │   ├── Arrays.js
│   │   ├── Callback.js
│   │   ├── DataTypes.js
│   │   ├── Math.js
│   │   ├── Middleware.js
│   │   ├── Objects.js
│   │   ├── Recursion.js
│   │   ├── Strings.js
│   │   ├── Variables.js
│   │   ├── alert_prompt_confirm.js
│   │   ├── fCC-notes.js
│   │   ├── functions
│   │   ├── index.html
│   │   └── loops
│   ├── apps
│   │   ├── CRUD
│   │   ├── async
│   │   ├── async-await
│   │   ├── colorPalette
│   │   ├── crewings
│   │   ├── football-game
│   │   ├── http-requests
│   │   ├── localStorage
│   │   ├── npm
│   │   ├── pagination
│   │   ├── promises
│   │   └── webpack
│   ├── arrays
│   │   ├── array_methods
│   │   ├── arrays_examples
│   │   └── index.html
│   ├── browser
│   │   ├── delegation
│   │   ├── dom
│   │   ├── events
│   │   └── lazy-load
│   ├── callback_closures
│   │   ├── 00-lecture.js
│   │   ├── 01-callbacks.js
│   │   ├── 02-closures.js
│   │   ├── 03-arrow-fns.js
│   │   └── index.html
│   ├── classes
│   │   ├── 00-lecture.js
│   │   ├── 01-class.js
│   │   ├── 02-inheritance.js
│   │   ├── 02-inheritance.mmd
│   │   ├── 03-OOP.js
│   │   ├── 04-new.js
│   │   ├── 05-class_reference.js
│   │   ├── 06-open_closed_principe.ts
│   │   ├── data.json
│   │   └── index.html
│   ├── objects
│   │   ├── 00-lecture.js
│   │   ├── 01-creation.js
│   │   ├── 02-methods.js
│   │   ├── 03-iteration.js
│   │   ├── 04-friends.js
│   │   ├── 05-cart.js
│   │   ├── 06-spread.js
│   │   ├── 07-destructuring.js
│   │   ├── 08-markup.js
│   │   ├── exercises
│   │   └── index.html
│   ├── playground.js
│   ├── prototypes
│   │   ├── 01-object-prototype.js
│   │   ├── 02-constructors.js
│   │   ├── 03-counter.js
│   │   └── index.html
│   ├── quests
│   │   ├── largest_triangle.js
│   │   ├── roman-numerals.js
│   │   └── sum_of_nums.js
│   └── this
│       ├── 01-this.js
│       ├── 02-fn-methods.js
│       ├── 03-counter.js
│       └── index.html
├── main.py
├── nested_projects
│   ├── JWT_token
│   │   ├── JWT.js
│   │   ├── api
│   │   ├── config
│   │   ├── server.js
│   │   └── user.js
│   ├── Pipe
│   │   ├── Pipeline.js
│   │   ├── Pipeline.test.js
│   │   ├── Pipeline.ts
│   │   ├── SWapiTypes.js
│   │   ├── SWapiTypes.ts
│   │   ├── index.html
│   │   ├── package-lock.json
│   │   └── package.json
│   ├── mongoose
│   │   ├── api
│   │   ├── controller
│   │   ├── server.js
│   │   └── service
│   ├── multer
│   │   └── multer.js
│   ├── nodemailer
│   │   ├── .env.example
│   │   ├── package-lock.json
│   │   ├── package.json
│   │   ├── public
│   │   ├── transporter.js
│   │   └── views
│   └── scrollLodash
│       ├── index.html
│       ├── lodash.js
│       └── styles.css
├── nodemon.json
├── package-lock.json
├── package.json
├── py_practices
│   ├── exception.py
│   ├── lists.py
│   ├── main.py
│   ├── man.py
│   ├── my_collections.py
│   ├── progs
│   │   ├── API_fetch.py
│   │   ├── ASCII_art.py
│   │   ├── QR_wifi_code.py
│   │   ├── RPS.py
│   │   ├── Voronoi_Crystal_World.py
│   │   ├── alarm_clock.py
│   │   ├── check_RAM.py
│   │   ├── digital_clock_program.py
│   │   ├── exer
│   │   ├── internet_speed.py
│   │   ├── random_characters_generator.py
│   │   ├── stopwatch.py
│   │   └── wifi_scanner.py
│   ├── py_data_types.py
│   └── strings.py
├── pyproject.toml
├── requirements.in
├── requirements.txt
├── scripts
│   ├── sync-version.js
│   ├── update-readme-structure.sh
│   └── venv-shell.sh
├── styles.css
├── tasks
│   ├── task_1
│   │   ├── css
│   │   ├── html
│   │   ├── index.html
│   │   └── js
│   ├── task_2
│   │   ├── 01-gallery.html
│   │   ├── 02-lightbox.html
│   │   ├── css
│   │   ├── index.html
│   │   └── js
│   ├── task_3
│   │   ├── .editorconfig
│   │   ├── .github
│   │   ├── .gitignore
│   │   ├── .htmlnanorc
│   │   ├── .parcelrc
│   │   ├── .posthtmlrc
│   │   ├── .prettierrc
│   │   ├── .sassrc
│   │   ├── package-lock.json
│   │   ├── package.json
│   │   └── src
│   └── task_4
│       ├── .editorconfig
│       ├── .gitignore
│       ├── .htmlnanorc
│       ├── .parcelrc
│       ├── .posthtmlrc
│       ├── .prettierrc
│       ├── .sassrc
│       ├── package-lock.json
│       ├── package.json
│       └── src
├── tsconfig.check.json
├── tsconfig.json
└── venv.sh

87 directories, 250 files
```
<!-- END GENERATED STRUCTURE -->

Root-level examples and configuration stay at the root. Generated environments
and Python caches are ignored and do not belong in the tracked tree.

## Mermaid diagrams

Diagrams are kept as standalone `.mmd` files next to the code they explain, so
they render in the GitHub file view and can be pasted into any Mermaid renderer:

| File                                         | Diagram                        |
| -------------------------------------------- | ------------------------------ |
| `algorithms/data_structures/stack.mmd`       | LIFO push/pop flow             |
| `algorithms/data_structures/queue.mmd`       | FIFO enqueue/dequeue flow      |
| `algorithms/data_structures/linked_list.mmd` | Node chain and pointer surgery |
| `algorithms/data_structures/binary_tree.mmd` | BST insert/search paths        |
| `algorithms/data_structures/trie.mmd`        | Prefix tree layout             |
| `algorithms/data_structures/union_find.mmd`  | Disjoint sets, union by rank   |
| `js_practices/classes/02-inheritance.mmd`    | `extends` / `super` chain      |
| `js_practices/Scripts/loops/Loops.mmd`       | Loop-type decision tree        |

Inline diagrams in Markdown use fenced ` ```mermaid ` blocks — see the
[repository map](#repository-map) above and the CI graph below.

## Tests

`npm test` discovers these eight Jest suites:

-   `algorithms/tests/js/data_structures.test.js`
-   `algorithms/tests/js/insertion_sort_visualization.test.js`
-   `algorithms/tests/js/searching.test.js`
-   `algorithms/tests/js/selection_sort_visualization.test.js`
-   `algorithms/tests/js/sorting.test.js`
-   `algorithms/tests/js/visualization.test.js`
-   `nested_projects/Pipe/Pipeline.test.js`
-   `js_practices/apps/npm/src/jest/sum.test.js`

Python tests live in `algorithms/tests/python/` — `conftest.py` puts
`algorithms/` on `sys.path`, so imports read
`from sorting.bubble import bubble_sort`.

Every new algorithm should be tested against at least: empty input, a single
element, sorted input, reverse order, duplicates, and random input. See
[`algorithms/tests/README.md`](algorithms/tests/README.md).

## Tooling & config

| File                   | Purpose                                                                          |
| ---------------------- | -------------------------------------------------------------------------------- |
| `.prettierrc.json`     | 4-space indent, single quotes, trailing commas, 80 cols, `proseWrap: always`     |
| `.prettierignore`      | Excludes lockfiles, vendored sources, `tasks/`, build output, `.hbs`, CODEOWNERS |
| `.markdownlint.jsonc`  | Disables the markdownlint rules that fight Prettier's Markdown output            |
| `babel.config.json`    | `@babel/preset-env` — what `babel-jest` uses to transform test files             |
| `tsconfig.json`        | ES2016 target, commonjs, `jsx: react`, `strict: true`                            |
| `tsconfig.check.json`  | CI type-check scope: `Pipe/` only (see below)                                    |
| `nodemon.json`         | `ts-node` for `.ts`, `python3` for `.py`; watches the active dirs                |
| `pyproject.toml`       | pytest paths, ruff (line 100, `E,F,W,I,B,UP`), mypy, pyright                     |
| `requirements.in/.txt` | pip-compile pinned Python deps                                                   |
| `.browserslistrc`      | Target browsers for the Parcel/Webpack apps                                      |

## CI / DevOps

```mermaid
flowchart TB
    trigger["push / PR → main<br/>weekly cron · manual dispatch"]

    trigger --> wfci["ci.yml"]
    trigger --> wfql["codeql.yml"]

    subgraph CIJOBS["CI workflow"]
        direction LR
        fmt["Prettier<br/>format:check"]
        jest["Jest<br/>Node 20 · Node 22"]
        tsc["TypeScript<br/>tsc --noEmit"]
        py["ruff + pytest<br/>Python 3.11"]
    end

    subgraph QLJOBS["CodeQL matrix"]
        direction LR
        qljs["javascript-typescript"]
        qlpy["python"]
        qlact["actions"]
    end

    wfci --> CIJOBS
    wfql --> QLJOBS

    CIJOBS --> gate{"all required<br/>jobs green?"}
    QLJOBS --> sec["Security tab<br/>SARIF results"]

    gate -- yes --> merge["CODEOWNERS review<br/>→ merge"]
    gate -- no --> fix["fix and push"]
    fix --> trigger

    bot["dependabot.yml<br/>npm · pip · actions"] -.->|opens PR| trigger

    classDef ok fill:#101a12,stroke:#7bc96f,color:#c8e6c9
    classDef warn fill:#1a1408,stroke:#ffb03b,color:#ffb03b
    classDef ops fill:#1a1428,stroke:#b47cff,color:#d9c8ff

    class jest,tsc,py,merge ok
    class fmt,fix warn
    class wfql,qljs,qlpy,qlact,sec,bot ops
```

### Workflows

| Workflow                                     | Trigger                                  | Jobs                                                          |
| -------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------- |
| [`ci.yml`](.github/workflows/ci.yml)         | push/PR to `main`, manual                | Prettier, Jest on Node 20 + 22, `tsc --noEmit`, ruff + pytest |
| [`codeql.yml`](.github/workflows/codeql.yml) | push/PR to `main`, Sat 04:22 UTC, manual | CodeQL for `javascript-typescript`, `python`, `actions`       |

Both use `concurrency` groups so a new push cancels the superseded run, and
`permissions: contents: read` by default (CodeQL adds `security-events: write`).

**Formatting is a hard gate.** The whole repo has been run through
`npm run format`, so `format:check` passes from a clean tree — run
`npm run format` before committing or the job fails.

The **type-check job is scoped** via `tsconfig.check.json` to
`nested_projects/Pipe/`.

### Repo governance

| File                                                                   | Role                                                                                                         |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| [`.github/CODEOWNERS`](.github/CODEOWNERS)                             | `@ChewBaccaYeti` owns everything; CI, manifests, and reference dirs listed explicitly                        |
| [`.github/dependabot.yml`](.github/dependabot.yml)                     | Weekly npm at root (grouped dev-tooling vs runtime), monthly for nested projects, `tasks/`, pip, and Actions |
| [`.github/pull_request_template.md`](.github/pull_request_template.md) | Area checkboxes + house-style / test / no-secrets checklist                                                  |
| [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE)                    | `bug_report.yml`, `new_reference.yml`, plus roadmap contact links                                            |
| [`SECURITY.md`](SECURITY.md)                                           | Private advisory reporting, scanning setup, no-secrets rule                                                  |

### Branch protection (configure in repo settings)

CODEOWNERS only takes effect once reviews are required. Recommended for `main`:

-   Require a pull request before merging, with **1 approval** and **Require
    review from Code Owners**.
-   Require status checks to pass: `Prettier`, `Jest (Node 20)`,
    `Jest (Node 22)`, `TypeScript`, `pytest + ruff`.
-   Require branches to be up to date before merging.
-   Dismiss stale approvals on new commits.

## Known issues

-   **Handlebars templates are unformattable.** Prettier parses `.hbs` /
    `.handlebars` as HTML and throws on partial markup inside `{{#each}}` blocks
    (a `<ul>` opened outside the block and closed inside it). Both extensions
    are in `.prettierignore`.
-   **`tasks/task_3/.github/workflows/deploy.yml` is dead.** GitHub only reads
    workflows from the repository root `.github/workflows/`, so this nested one
    never runs. It also pins `actions/checkout@v2.3.1` and
    `JamesIves/github-pages-deploy-action@4.1.0`. Move it to the root and bump
    the actions if Pages deployment is wanted.
-   **The root `index.html` / `styles.css`** are a leftover freeCodeCamp
    CatPhotoApp exercise, not a project entry point.

## Docs

-   [`algorithms/README.md`](algorithms/README.md) — complexity tables and the
    full algorithm index.
-   [`algorithms/tests/README.md`](algorithms/tests/README.md) — how to run and
    add tests on both language sides.
-   [`CLAUDE.md`](CLAUDE.md) — guidance for Claude Code sessions in this repo.

## License

ISC © Venedykt Mitishov
