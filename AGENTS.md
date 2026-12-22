# WSFC website

React, TypeScript, Vite and Tailwind CSS site for West Sacramento Futbol Club,
served by Cloudflare Workers static assets.

## Commands

- `npm install`: install dependencies
- `npm run dev`: start the local server
- `npm run lint` and `npm run build`: run both before finishing any change

There is no automated test suite. Check layout and navigation changes in a
browser at phone and desktop widths.

## Conventions

Read `.claude/skills/wsfc-www/SKILL.md` before changing pages, navigation,
styles or club data. `README.md` covers the content model, and
`CONTRIBUTING.md` has the pull request checklist.

## GitHub access

Use the `tamsler` GitHub account for this repository. The machine may default to
another account, which cannot push here.

- Run `gh` as `GH_TOKEN=$(gh auth token --user tamsler) gh ...`. Do not run
  `gh auth switch`, because it affects other repositories.
- Before pushing, check that this prints `username=tamsler`:
  `printf 'protocol=https\nhost=github.com\n\n' | git credential fill | grep ^username`
- If it does not, as in a fresh clone, set the account for this repository only:

```bash
git config --local --add credential.https://github.com.helper ''
git config --local --add credential.https://github.com.helper '!f() { test "$1" = get && echo username=tamsler && echo "password=$(gh auth token --user tamsler)"; }; f'
```

Never print a token or commit one.

## Deployment

| Environment | Worker | Branch | Command |
|---|---|---|---|
| Development | `wsfc-www-develop` | `develop` | `npm run deploy:dev` |
| Production | `wsfc-www` | `main` | `npm run deploy:prod` |

Deploy with the Cloudflare CLI, `cf`, through the scripts above. They build the
site and select the Worker with `--mode`, as set in `cloudflare.config.ts`.

- Deploy only when the user asks. Use development unless they say production.
- Run `npm run lint` first.
- To check a deployment without publishing it, add `-- --dry-run`, for example
  `npm run deploy:dev -- --dry-run`. Run one at a time.
- Do not run `wrangler deploy`. It ignores `cloudflare.config.ts`, and from
  `main` it publishes to production.
- Check sign-in with `npx cf auth whoami`. If signed out, ask the user to run
  `npx cf auth login`.

Pushing to `develop` or `main` also deploys that branch's Worker through
Cloudflare Workers Builds, so treat a push to `main` as a production deployment.
`develop` builds use `cf`. `main` builds still run Wrangler and read
`wrangler.toml`, whose `name` differs between the two branches. Keep each
branch's own value when merging, and keep the file until `main` builds use `cf`.

To move production to `cf`, follow `docs/production-cf-cutover.md`.
