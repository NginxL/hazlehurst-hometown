# Hazlehurst Community Guide

An unofficial guide to Hazlehurst, Mississippi: town history, places to see, upcoming events, and a searchable directory of local businesses, churches, schools and organizations.

Plain HTML, CSS and JavaScript. No frameworks, no build step, no server. It runs free on GitHub Pages.

## Project layout

```
hazlehurst-hometown/
├── index.html      The page: history, places, and the sections that data fills in
├── css/styles.css  All styling (colors and fonts are set at the top)
├── js/data.js      Listings, events and contact settings. Most edits happen here.
├── js/main.js      Draws the events board and directory, handles search and filters
└── README.md
```

## Get started

You need two free tools: **VS Code**, the editor, and **Git**, which tracks changes and sends them to GitHub. Follow the steps for your computer.

Helping out on someone else's copy? First click **Fork** at the top right of the repo on GitHub, then use your fork's address in step 4.

### On a Mac

1. **Install VS Code.** From https://code.visualstudio.com/Downloads, download the **Apple Silicon** `.dmg` (or **Intel chip** on Macs from before 2020). Open it and drag Visual Studio Code into Applications.
2. **Install Git.** Open Terminal and run `git --version`. If Git isn't installed yet, your Mac offers to install the developer tools. Click **Install**.
3. **Tell Git who you are.** You only do this once per computer. Use the email on your GitHub account, or GitHub's private no-reply address from **Settings > Emails**.

   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```

4. **Get the code.** In VS Code, press **Cmd+Shift+P**, run **Git: Clone**, paste the repo address, and pick a folder to save it in. Click **Open** when VS Code asks.
5. **Preview the site.** Press **Cmd+Shift+X**, install the **Live Server** extension, open `index.html`, and click **Go Live** in the bottom-right corner. The page reloads every time you save.

### On Windows

1. **Install VS Code.** From https://code.visualstudio.com/Downloads, download the Windows **User Installer**: **x64** for most laptops, **Arm64** if yours has a Snapdragon processor. While installing, leave **Add to PATH** checked and also check **Add "Open with Code" action to Windows Explorer**.
2. **Install Git.** Download **Git for Windows** from https://git-scm.com/downloads/win and run it. The default answers are fine, with two changes:
   - On the default editor screen, choose **Use Visual Studio Code as Git's default editor**.
   - On the initial branch name screen, choose **Override the default branch name** and type `main`.

   Prefer the command line? Run these in PowerShell instead of the two installers:

   ```powershell
   winget install --id Microsoft.VisualStudioCode -e
   winget install --id Git.Git -e
   ```

3. **Tell Git who you are.** Close and reopen VS Code so it finds Git, then open a terminal with **Terminal > New Terminal** and run:

   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```

4. **Get the code.** Press **Ctrl+Shift+P**, run **Git: Clone**, paste the repo address, and pick a folder such as Documents. Click **Open** when VS Code asks. The first time you push, a browser window opens so you can sign in to GitHub.
5. **Preview the site.** Press **Ctrl+Shift+X**, install the **Live Server** extension, open `index.html`, and click **Go Live** in the bottom-right corner.

Good to know on Windows: VS Code's terminal opens PowerShell, and every `git` command in this README works the same there. The repo's `.gitattributes` file keeps line endings consistent, so files edited on Windows and on a Mac don't show up as changed when they aren't.

## Before you publish

1. Open `js/data.js` and change the `SITE` settings at the top:
   - `contactEmail`: the address that listing requests should go to
   - `githubRepo`: your repository's address
2. Replace the entries marked `sample: true` with real ones, or delete them once you have a few real listings.
3. Double-check the history and places text in `index.html` against the sources below. Fix anything locals know better.

## Publish free on GitHub Pages

1. On GitHub, create a new **public** repository named `hazlehurst-hometown`. (Free accounts can only publish Pages sites from public repos.)
2. In Terminal, from this folder:

   ```bash
   git init
   git add .
   git commit -m "First version of Hazlehurst Community Guide"
   git branch -M main
   git remote add origin https://github.com/duquantillman/hazlehurst-hometown.git
   git push -u origin main
   ```

3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick **main** and **/ (root)**, then **Save**.
4. After a minute or two the site is live at `https://duquantillman.github.io/hazlehurst-hometown/`.

Every push to `main` updates the live site.

## Add a listing or event

All listings and events live in `js/data.js`. Copy an existing entry, paste it below the last one, and change the values. Keep the commas between entries.

```js
{
  category: "business",            // business, church, school or community
  name: "Example Barbershop",
  description: "Cuts, shaves and lineups. Walk-ins welcome.",
  address: "123 Main St, Hazlehurst, MS 39083",
  phone: "(601) 555-0100",
  website: "https://example.com",  // optional
},
```

Events use `date: "YYYY-MM-DD"`. Events whose date has passed move to "Recently in town" automatically. If a date isn't set yet, use `date: null` with a `dateLabel` like `"Spring 2027"`.

### Contributing as a friend or collaborator

The `main` branch is protected, so every change goes through a pull request.

1. Set up with the **Get started** steps above, cloning your fork.
2. Make a branch for your change:

   ```bash
   git checkout -b add-listings
   ```

3. Edit `js/data.js` and check with Live Server that your entry shows up. Then commit and push:

   ```bash
   git add js/data.js
   git commit -m "Add listings for downtown businesses"
   git push -u origin add-listings
   ```

4. On GitHub, open a pull request into `main`. The owner reviews it, and once it's merged the live site updates on its own.

## Ideas to build next

- A map of the places in "See and do"
- A Google Form for listing requests, so people don't need email
- Photos taken locally (only use photos you took or have permission to use)
- An "Add to calendar" button on each event
- A custom domain

## Sources for the history and places text

- Hazlehurst, Mississippi (Wikipedia): https://en.wikipedia.org/wiki/Hazlehurst,_Mississippi
- Copiah County MS GenWeb, Hazlehurst: https://msgw.org/copiah/places/hazlehurst/hazlehurst.html
- Copiah County towns history: https://www.msgw.org/copiah/Resources/Reference/History/Communities/Copiah_County/copiah_county.htm
- Hazlehurst station, Great American Stations (Amtrak): https://www.greatamericanstations.com/stations/HAZ
- Hazlehurst station (Wikipedia): https://en.wikipedia.org/wiki/Hazlehurst_station
- Amtrak ridership and distances, Rail Passengers Association: https://www.railpassengers.org/site/assets/files/2029/haz.pdf
- Robert Johnson Birthplace, Mississippi Blues Trail: https://msbluestrail.org/?p=449
- Robert Johnson marker, Historical Marker Database: https://www.hmdb.org/m.asp?m=81864
- Robert Johnson House, Atlas Obscura: https://www.atlasobscura.com/places/robert-johnson-house
- Hazlehurst and Vicinity, SAH Archipedia: https://sah-archipedia.org/node/86464
- "Robert Johnson festival a celebration of the blues," Daily Leader (May 2007, second annual festival): https://dailyleader.com/?p=84623
- Mural and marker dedication, Daily Leader: https://dailyleader.com/?p=78349

## About

Hazlehurst Community Guide is an independent, unofficial site and is not affiliated with the City of Hazlehurst or Copiah County. Built by DuQuan Tillman Solutions.
