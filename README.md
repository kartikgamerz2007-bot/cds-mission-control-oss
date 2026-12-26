# Mission Control — open study workspace

Free, offline-first examination preparation. Configure your exam, topics, study budget and marking rules. No paid API or account required.

## Development preview (v0.1)

- Adaptive topic prioritization, practice scoring and accuracy analytics.
- Flashcard recall with fixed interval scheduling.
- Responsive dark/light interface and local data persistence.
- Validated JSON backup import/export and service-worker offline shell.

## Run locally

Use Node.js 22+ and Python 3. No npm dependencies.

```sh
npm test
npm run check
npm run dev
```

Open http://localhost:8080. The service worker requires HTTPS or localhost.

## Architecture

`src/engine.mjs` contains reusable learning functions; `src/app.mjs` manages the UI and storage. `tests/engine.test.mjs` contains regression tests. See [engine notes](docs/ENGINE.md) and [roadmap](docs/ROADMAP.md).

## Limitations

Development preview; browser validation and CI still pending. Revision uses fixed intervals, not FSRS. No cloud sync, official question bank or live AI tutor. The exam date is stored but not yet used in scheduling. No prediction of exam success. Browser data is not encrypted by the app; export backups before clearing site data. Hosting providers may process access logs.

## Contribute

Report reproducible bugs and propose useful changes through GitHub Issues. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Use synthetic data and original or licensed content. Independent project, not affiliated with examination authorities.

MIT licensed; see LICENSE.
