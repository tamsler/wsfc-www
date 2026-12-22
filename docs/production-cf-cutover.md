# Playbook: switch production deploys to `cf`

Moves the `wsfc-www` Worker's automatic builds from Wrangler to `cf`, retires
`wrangler.toml` and publishes `develop` to production. `wsfc-www-develop`
already deploys with `cf`.

**Production changes at step 5.** Agents need the user's explicit approval
before step 2, which changes production's build settings, and again before
step 5, which publishes the site.

## Before you start

- [ ] The content on https://wsfc-www-develop.tamsler.workers.dev is approved,
      including the venue, Zoom link and dates on `/agm`.
- [ ] The mobile menu, `/fields` and `/code-of-conduct` work on a real phone.
- [ ] `npx cf auth whoami` shows you are signed in, and `jq` is installed.
- [ ] Git and `gh` use the `tamsler` account. See [AGENTS.md](../AGENTS.md).
- [ ] No one else plans to push to `main` until this is finished.

Run every step from the repository root, in the same terminal session.

## 1. Check locally and record the current state

```bash
git switch develop && git pull --ff-only
npm ci && npm run lint
npm run deploy:prod -- --dry-run

BACKUP=$(mktemp -d); echo "$BACKUP"
PROD=$(npx cf workers get wsfc-www | jq -er .id)
DEV=$(npx cf workers get wsfc-www-develop | jq -er .id)
npx cf builds workers get "$PROD" > "$BACKUP/prod.json"
npx cf builds workers get "$DEV" > "$BACKUP/dev.json"

OLD_VERSION=$(npx cf workers deployments list --worker wsfc-www \
  | jq -er '.deployments[0].versions[0].version_id'); echo "$OLD_VERSION"
```

Write down the backup folder and `OLD_VERSION`. Rollback needs them.

## 2. Change the build commands

Add `--dry-run` to either command to see the request without sending it.

```bash
npx cf builds workers edit "$PROD" --body '{
  "production_settings": {"deploy_command": "npx cf deploy dist --mode prod"},
  "previews_base_config": {"deploy_command": "npx cf workers versions create dist --mode prod"}
}'

npx cf builds workers edit "$DEV" --body '{
  "previews_base_config": {"deploy_command": "npx cf workers versions create dist --mode dev"}
}'
```

Compare with the backups. Only the deploy commands should differ:

```bash
npx cf builds workers get "$PROD" | diff "$BACKUP/prod.json" -
npx cf builds workers get "$DEV" | diff "$BACKUP/dev.json" -
```

The live site does not change. Until step 5, a push to `main` fails to deploy,
because `main` does not have `cloudflare.config.ts` yet.

## 3. Remove `wrangler.toml` on `develop`

1. Run `git rm wrangler.toml`.
2. Remove the Wrangler details from the Deployment sections of `README.md` and
   `AGENTS.md`, and the link to this playbook.
3. In `.claude/skills/wsfc-www/SKILL.md`, replace the `wrangler.toml` entry with
   `cloudflare.config.ts`.
4. Check what is left with `git grep -n wrangler -- ':!package-lock.json'`.
5. Run `npm run lint` and `npm run build`, then commit and push `develop`.

## 4. Check both builds

Pushing `develop` deploys the development site and uploads a production
*preview*, which tests the new production setup without publishing it.

```bash
GH_TOKEN=$(gh auth token --user tamsler) gh api \
  repos/tamsler/wsfc-www/commits/develop/check-runs \
  --jq '.check_runs[] | [.name, .status, .conclusion] | @tsv'
```

Continue only when `wsfc-www` and `wsfc-www-develop` both show `success`.
Otherwise, read the log with `npx cf builds logs <build-id>`. The build ID is in
the check's details on GitHub.

## 5. Publish to production

```bash
git switch main && git pull --ff-only
git merge develop
```

Git reports a conflict because `main` has its own `wrangler.toml`. Keep the
deletion, and confirm that `main` now matches `develop`:

```bash
git rm wrangler.toml
git commit --no-edit
git diff --stat develop
```

The last command should print nothing. If it lists files, stop and find out why.
Then publish:

```bash
git push origin main
```

## 6. Confirm production

- [ ] The `wsfc-www` check on the `main` commit shows `success`.
- [ ] https://westsacramentofc.org and https://westsaccompsoccer.org both load
      the new site.
- [ ] `/agm`, `/fees`, `/fields` and `/code-of-conduct` load when opened directly.
- [ ] `npx cf workers get wsfc-www` still lists both domains.

Then switch back to `develop`, merge `main` into it, and delete this playbook.

## Rollback

**The site is broken.** Put the previous version back first:

```bash
npx cf workers deployments create --worker wsfc-www --strategy percentage \
  --versions "[{\"version_id\":\"$OLD_VERSION\",\"percentage\":100}]"
```

This does not change Git, so the next push to `main` publishes again. Fix the
problem on `develop` before pushing.

**`cf` builds fail and you need Wrangler back.** Restore the old commands, and
restore `wrangler.toml` on any branch that no longer has it:

```bash
npx cf builds workers edit "$PROD" --body '{
  "production_settings": {"deploy_command": "npx wrangler deploy"},
  "previews_base_config": {"deploy_command": "npx wrangler versions upload"}
}'
npx cf builds workers edit "$DEV" --body '{
  "previews_base_config": {"deploy_command": "npx wrangler versions upload"}
}'
```
