# GitHub + Vercel setup (Windows PowerShell)

Nothing here runs automatically. Run each stage only after you have approved it.

## Stage 0 - Verify your local copy (safe, read-only)
```powershell
cd "C:\Users\Administrator\Downloads\md-borhan-portfolio\md-borhan-portfolio"
node -v ; npm -v ; git --version
```
Node 18+ is required. Then compare with the delivered version using `verify-copy.ps1` + `manifest-v1.txt`.

## Stage 1 - Local build check (safe)
```powershell
npm ci
npm run build
```

## Stage 2 - Local git only (safe, does not touch GitHub)
Use your GitHub **noreply** address so your real email is not stored in the public history
(GitHub > Settings > Emails > "Keep my email addresses private", then copy the `...@users.noreply.github.com` address shown).
```powershell
git init -b main
git config --local user.name "Md Borhan Uddin"
git config --local user.email "<your-github-noreply-address>"
git add .
git status
git ls-files            # review: no .env, no node_modules, no dist
git commit -m "Initial commit: Midnight Field portfolio"
```

## Stage 3 - Create the public repository (needs your approval)
Option A, GitHub CLI:
```powershell
gh auth login
gh repo create mdborhanuddin829-code/md-borhan-portfolio --public --description "Premium interactive portfolio: AI, software and the future of smart agriculture." --source=. --remote=origin
```
Option B, website: create an empty public repo named `md-borhan-portfolio` (no README, no .gitignore, no license), then:
```powershell
git remote add origin https://github.com/mdborhanuddin829-code/md-borhan-portfolio.git
```

## Stage 4 - Push (needs your approval)
```powershell
git push -u origin main
```

## Stage 5 - Deploy on Vercel (needs your approval)
1. vercel.com > Add New > Project > import `md-borhan-portfolio`.
2. Framework preset **Vite**, build command `npm run build`, output directory `dist`. Leave `SITE_URL` empty for the first deploy.
3. Deploy. Vercel shows the assigned URL.
4. Project > Settings > Environment Variables: add `SITE_URL` = that exact URL (with `https://`, no trailing slash), for Production.
5. Deployments > latest > Redeploy, so the social-preview image URLs are rebuilt.
6. Check the preview with the LinkedIn Post Inspector / opengraph checker.
This creates a new Vercel project; your existing portfolio is not touched until you move a domain yourself.
