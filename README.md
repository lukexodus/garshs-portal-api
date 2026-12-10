# Student Portal API — GARSHS

The API behind a school portal for General Artemio Ricarte Senior High School: attendance,
grades, inventory, class sections and a small class feed. Written in 2023 and deployed at
that school. The earlier build for CBNHS Poblacion was never put into service.

**Status:** no longer in production. Security-hardened in December 2026
after a JWT signing key was found committed to this public repository — see
[`SECURITY-postmortem-2026-12.md`](SECURITY-postmortem-2026-12.md). Kept public as a
reference.

## What it does

- **Attendance** — per-section daily recording, configured per school year.
- **Grades** — subject grades, GWA computation, Excel and PDF exports.
- **Inventory** — school property tracking with QR labels.
- **Sections and subjects** — senior high strands and sections, with advisers and subject
  teachers.
- **Feed** — a small class-scoped social feed.

No student data is in this repository, and none should ever be added. The seeder creates
placeholder records only.

## Stack

| Layer | Choice |
| --- | --- |
| Runtime | Node.js, Express 4, MongoDB driver 5 |
| Auth | JWT (RS256) via `passport-jwt`, bcrypt password hashes |
| Tests | Node's built-in `node:test` runner |
| UI | separate repository, [`garshs-portal-client`](https://github.com/lukexodus/garshs-portal-client) |

This repository is the API only.

## Quick start

Requires Node 20+ and MongoDB.

```bash
cp .env.example .env          # fill in DB_STRING, DB_NAME and the JWT keys
npm ci
npm run seed                  # 1 admin, 1 teacher, 12 demo students in section 11-krypton
npm start                     # http://localhost:5000
# login: POST /api/v1/users/login  { email, password }
```

Keys are generated outside the repository:

```bash
openssl genrsa -out jwt-private.pem 2048
openssl rsa -in jwt-private.pem -pubout -out jwt-public.pem
# point JWT_PRIVATE_KEY_PATH / JWT_PUBLIC_KEY_PATH at them
```

Demo accounts created by the seeder, all with password `demo1234`:

| Role | Email |
| --- | --- |
| Super admin | `admin@demo.local` |
| Teacher / adviser | `teacher@demo.local` |
| Student | `student01@demo.local` … `student12@demo.local` |

Docker alternative:

```bash
docker compose up -d mongo
docker compose --profile seed run --rm seed
docker compose up api
```

## Configuration

| Variable | Purpose |
| --- | --- |
| `DB_STRING` | MongoDB connection string |
| `DB_NAME` | Database name (the API does not pick one for you) |
| `JWT_PRIVATE_KEY` / `JWT_PRIVATE_KEY_PATH` | RS256 signing key |
| `JWT_PUBLIC_KEY` / `JWT_PUBLIC_KEY_PATH` | RS256 verification key |
| `RECAPTCHA_SECRET_KEY` | Server-side only, never sent to the browser |
| `CLIENT_URL` | Allowed CORS origin |

The API refuses to start if the JWT keys are missing rather than falling back to a file in
the repository.

## Tests

```bash
npm test                                        # 20 tests, no services needed
DB_STRING=mongodb://127.0.0.1:27017 DB_NAME=x npm test   # 28 tests, including HTTP
```

Three layers, in order of what they can catch:

- **Contract** — a token signed by any key other than the configured one is rejected, plus
  HMAC and `alg:none` confusion, expiry reporting, and refusal to start without keys.
- **Static gates** — `config/authz.js` lists every endpoint reachable without a token, with a
  reason, and `config/authorization.js` lists every mutation any signed-in account can
  perform, with a verdict. The suite fails when code and either table disagree.
- **HTTP** — `supertest` against the real handlers, with fixtures from `seed.js`. The database
  comes from `DB_STRING`/`DB_NAME`; without them these tests are reported as skipped rather
  than silently absent. CI runs a `mongo:7` service so they always execute there.

## Security

- `gitleaks` runs in CI and in a pre-commit hook (`scripts/setup-hooks.sh`).
- [`SECURITY-postmortem-2026-12.md`](SECURITY-postmortem-2026-12.md) records what was
  exposed, for how long, and what was not.

## Known limitations

- Schema changes were made by one-off scripts (`add*.js`, `fix.js`) rather than migrations.
- The 68 endpoints have no characterization tests; only the auth path is covered.
- No CI job runs the test suite yet; only the secret scan is automated.

## Licence

ISC, per the `license` field in `package.json`.
