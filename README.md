# Rikza Afaf, Portfolio

Personal portfolio built with Next.js 15, TypeScript, Tailwind CSS 4 and Framer Motion.
It is exported as a static site and hosted free on GitHub Pages.

## 1. Install the tools (once)

- Node.js LTS: https://nodejs.org (default options)
- Git: https://git-scm.com/downloads (default options)
- VS Code (optional, for editing): https://code.visualstudio.com

Check in a terminal (on Windows, use "Git Bash" or the VS Code terminal):

```bash
node -v
git -v
```

## 2. Run it on your laptop

Unzip the project, open the `rikza-portfolio` folder in VS Code (File > Open Folder), then open Terminal > New Terminal:

```bash
npm install      # first time only
npm run dev      # open http://localhost:3000
```

Press Ctrl + C in the terminal to stop it.

## 3. Editing content

- All text, links, projects, experience and education: `src/data/portfolio.ts`
- Project images: `public/projects/`
- Resume for the Download button: `public/Rikza-Afaf-Resume.pdf` (replace the file, keep the name)

## 4. Put it live on GitHub Pages

### Create the repo

On github.com (signed in as rikzacoded), click New repository and name it exactly:

```
rikzacoded.github.io
```

Public, nothing else ticked. This name makes the site load at https://rikzacoded.github.io.

### Create a token (used instead of the password when pushing)

GitHub > Settings > Developer settings > Personal access tokens > Tokens (classic) > Generate new token.
Tick `repo` and `workflow`, generate, and copy it somewhere safe (it is shown only once).

### Push the code

In the project folder:

```bash
git init
git config user.name "Rikza Afaf"
git config user.email "rikzafaf@gmail.com"
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/rikzacoded/rikzacoded.github.io.git
git push -u origin main
```

When asked, the username is `rikzacoded` and the password is the token.

### Turn on Pages

In the repo: Settings > Pages > Source: GitHub Actions.
Then open the Actions tab. If the first run failed (because Pages was still off), open it and click Re-run all jobs.
When it is green (about 2 minutes), https://rikzacoded.github.io is live.

### Custom domain (after the github.io link works)

1. In Hostinger hPanel, DNS for lehrefishan.com, add a record:
   Type `CNAME`, Name `portfolio`, Target `rikzacoded.github.io`
2. In GitHub: Settings > Pages > Custom domain, enter `portfolio.lehrefishan.com`, Save.
3. When the DNS check passes, tick Enforce HTTPS.

Add the domain in GitHub only after the DNS record exists.

## 5. Updating the live site

After any change:

```bash
git add .
git commit -m "what changed"
git push
```

GitHub rebuilds and publishes it in about 2 minutes (watch the Actions tab).

## Still to fill in

- Contact form: get a free key at https://web3forms.com with rikzafaf@gmail.com and paste it into `web3formsKey` in `src/data/portfolio.ts`. Until then the form opens the visitor's email app.
- Netflix Clone source code: add the repo link to `codeUrl` for that project.
