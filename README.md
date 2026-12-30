# Secret Scan for Demo Lab

Intentionally vulnerable. Do not deploy. The original commit contains random, fake secrets; their two Gitleaks findings are baselined in `.gitleaksignore`.

| Job | Finds | Where |
|---|---|---|
| secrets (Gitleaks) | historical fake API key and password | `src/config.js` |
| dependencies (OSV-Scanner) | old axios, express, lodash, minimist | `package-lock.json` |

## Run it

The workflow runs on pull requests only, so put the workflow on `main` first,
then open a PR with the vulnerable files. Use a new, empty repo.

```bash
git init -b main
git add .github README.md .gitignore
git commit -m "Add scan workflow"
git remote add origin git@github.com:<you>/scan-test.git
git push -u origin main

git checkout -b test-vulns
git add package.json package-lock.json src
git commit -m "Add vulnerable app"
git push -u origin test-vulns
```

Open a PR from `test-vulns` to `main`. The dependencies job should **fail**; the secrets job ignores only the two known fake values from the original commit.

## Run locally

```bash
docker run --rm -v "$PWD:/repo" ghcr.io/gitleaks/gitleaks:v8.21.2 detect --source /repo --no-banner
docker run --rm -v "$PWD:/repo" ghcr.io/google/osv-scanner:v1.9.1 scan --lockfile /repo/package-lock.json
```

Gitleaks `detect` reads git history, so commit before running it.

## Make it pass

- Dependencies: `npm install axios@latest express@latest lodash@latest minimist@latest`, then commit the lockfile.
- Secrets: read values from `process.env`. The app does this already, and the two
  findings from the original commit are baselined. For a real leak, rotate the
  secret first.
