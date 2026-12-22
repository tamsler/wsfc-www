# Playbook: publish to production

Publishes `develop` to https://westsacramentofc.org and
https://westsaccompsoccer.org. Pushing to `main` deploys the `wsfc-www` Worker
with `cf`. Agents need the user's explicit approval before step 3.

## 1. Before you start

- [ ] The content on https://wsfc-www-develop.tamsler.workers.dev is approved
      and has been checked on a real phone.
- [ ] `npx cf auth whoami` shows you are signed in, and `jq` is installed.
- [ ] Git and `gh` use the `tamsler` account. See [AGENTS.md](../AGENTS.md).

## 2. Check locally and record the live version

```bash
git switch develop && git pull --ff-only
npm ci && npm run lint && npm audit
npm run deploy:prod -- --dry-run

OLD_VERSION=$(npx cf workers deployments list --worker wsfc-www \
  | jq -er '.deployments[0].versions[0].version_id'); echo "$OLD_VERSION"
```

Write down `OLD_VERSION`. Rollback needs it.

## 3. Publish

```bash
git switch main && git pull --ff-only
git merge develop
git diff --stat develop
```

The last command should print nothing. If it lists files, stop and find out why.
Then publish:

```bash
git push origin main
```

## 4. Confirm

- [ ] The `wsfc-www` check on the `main` commit shows `success`:

  ```bash
  GH_TOKEN=$(gh auth token --user tamsler) gh api \
    repos/tamsler/wsfc-www/commits/main/check-runs \
    --jq '.check_runs[] | [.name, .status, .conclusion] | @tsv'
  ```

- [ ] Both domains load the new site, and pages load when opened directly.
      Old pages can appear for a few minutes while Cloudflare updates.

If the build failed, read its log with `npx cf builds logs <build-id>`. The
build ID is in the check's details on GitHub.

## Rollback

Put the previous version back:

```bash
npx cf workers deployments create --worker wsfc-www --strategy percentage \
  --versions "[{\"version_id\":\"$OLD_VERSION\",\"percentage\":100}]"
```

This does not change Git, so the next push to `main` publishes again. Fix the
problem on `develop` before pushing.
