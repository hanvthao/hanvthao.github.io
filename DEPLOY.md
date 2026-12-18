# Publishing to GitHub Pages

The site goes live at **https://hanvthao.github.io/**. It is published from the public repo `hanvthao/hanvthao.github.io`, which holds **only this `website/` folder**. The private `freelance` monorepo (with the demo source code) is never pushed there.

The repo lives under the GitHub account `hanvthao` (the one `gh` is logged in as). The GitHub contact link shown on the site stays `github.com/potato16`, the owner's approved contact.

How it works:

- `git subtree split --prefix website` turns `website/` into its own branch, `pages-export`.
- That tree is pushed to `main` of the public repo.
- `.github/workflows/deploy.yml` (in this folder, so at the root of the public repo) builds the site with Node from `.nvmrc` and `npm ci`, then deploys it with GitHub Actions.

Run all commands from the root of the private monorepo (`~/dev/freelance`), on `master`, with a clean working tree.
The commands work in zsh and bash. Keep the braces in `"${COMMIT}:refs/heads/main"`: in zsh, `$COMMIT:r` would be read as a modifier.

## Why not push `pages-export` as it is

The commits in `pages-export` carry the local git identity of this laptop (user name and machine hostname), which is not meant to be public. The steps below publish the same files as one new commit per release, written as **Hàn Văn Thạo <hanvthao@gmail.com>** (the public email). Nothing else in the history leaves the laptop.

## First publish

```sh
cd ~/dev/freelance
git checkout master
git status --short                    # must print nothing

# 1. Log in to GitHub as hanvthao (once per machine)
gh auth login --hostname github.com --git-protocol https --web
gh auth setup-git

# 2. Create the public repo if it does not exist yet
gh repo view hanvthao/hanvthao.github.io >/dev/null 2>&1 \
  || gh repo create hanvthao/hanvthao.github.io --public \
       --description "Hàn Văn Thạo: app, chatbot và tự động hoá cho cửa hàng nhỏ"
git remote get-url pages >/dev/null 2>&1 \
  || git remote add pages https://github.com/hanvthao/hanvthao.github.io.git

# 3. Export website/ and replace main with one clean, orphan commit
git subtree split --prefix website -b pages-export
TREE=$(git rev-parse 'pages-export^{tree}')
COMMIT=$(GIT_AUTHOR_NAME="Hàn Văn Thạo" GIT_AUTHOR_EMAIL="hanvthao@gmail.com" \
         GIT_COMMITTER_NAME="Hàn Văn Thạo" GIT_COMMITTER_EMAIL="hanvthao@gmail.com" \
         git commit-tree "$TREE" -m "Publish site ($(date +%F))")
git push --force pages "${COMMIT}:refs/heads/main"

# 4. Turn on Pages with "GitHub Actions" as the source (once).
#    A <user>.github.io repo gets Pages switched on by itself at the first push,
#    so the POST answers 409 and the PUT does the switch.
gh api -X POST repos/hanvthao/hanvthao.github.io/pages -f build_type=workflow \
  || gh api -X PUT repos/hanvthao/hanvthao.github.io/pages -f build_type=workflow

# 5. The first push ran before Pages was on, so run the deploy again and watch it
gh workflow run deploy.yml -R hanvthao/hanvthao.github.io --ref main
sleep 5
gh run watch -R hanvthao/hanvthao.github.io \
  "$(gh run list -R hanvthao/hanvthao.github.io --workflow deploy.yml --limit 1 --json databaseId -q '.[0].databaseId')"
```

Check it is live (the first deploy can take a minute or two):

```sh
curl -sI https://hanvthao.github.io/            | head -1   # HTTP/2 200
curl -sI https://hanvthao.github.io/en/         | head -1   # HTTP/2 200
curl -s  https://hanvthao.github.io/robots.txt
curl -sI https://hanvthao.github.io/nope        | head -1   # HTTP/2 404, custom page
```

## Republish after a change

Commit the change to `website/` on `master` first. Then:

```sh
cd ~/dev/freelance && git checkout master && git status --short   # must print nothing
git subtree split --prefix website -b pages-export
TREE=$(git rev-parse 'pages-export^{tree}')
COMMIT=$(GIT_AUTHOR_NAME="Hàn Văn Thạo" GIT_AUTHOR_EMAIL="hanvthao@gmail.com" \
         GIT_COMMITTER_NAME="Hàn Văn Thạo" GIT_COMMITTER_EMAIL="hanvthao@gmail.com" \
         git commit-tree "$TREE" -m "Publish site ($(date +%F))")
git push --force pages "${COMMIT}:refs/heads/main"
```

The commit is deliberately created without a parent, so the public branch has exactly one commit and never retains prior public-site history. The force-push starts the workflow; the site updates when it finishes (`gh run watch -R hanvthao/hanvthao.github.io`). To redeploy without a change, run `gh workflow run deploy.yml -R hanvthao/hanvthao.github.io`.

## Before every publish

- `cd website && npm run build`: the build fails if a shown contact still says TODO.
- Only these personal details are approved for the public site: the name Hàn Văn Thạo, Zalo 0962 490 961, Messenger nguoitrongkhoaitay, email hanvthao@gmail.com, LinkedIn linkedin.com/in/thaohan, GitHub github.com/potato16. Phone numbers inside the demo screenshots belong to fictional customers.
- Never put `.env` files or keys in `website/`; everything there becomes public.

## If the address ever changes

`astro.config.mjs` defaults to `site: https://hanvthao.github.io`, `base: /`. For a custom domain, set `SITE_URL` in the workflow's build step and add `public/CNAME`. For a project site such as `hanvthao.github.io/portfolio`, also set `BASE_PATH: /portfolio`.
