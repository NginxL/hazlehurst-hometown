# Hazlehurst Hometown

An unofficial community guide to Hazlehurst, Mississippi: town history, places to see, upcoming events, and a searchable directory of local businesses, churches, schools and organizations.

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

## Run it on your Mac

Double-click `index.html`, or open the folder in VS Code and use the Live Server extension so the page reloads every time you save.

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
   git commit -m "First version of Hazlehurst Hometown"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/hazlehurst-hometown.git
   git push -u origin main
   ```

3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick **main** and **/ (root)**, then **Save**.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/hazlehurst-hometown/`.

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

1. Fork the repo, or ask to be added as a collaborator.
2. Make a branch: `git checkout -b add-listings`
3. Edit `js/data.js`, open `index.html` to check your entry shows up, then commit and push.
4. Open a pull request. The owner reviews it and merges.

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

Hazlehurst Hometown is an unofficial community guide and is not affiliated with the City of Hazlehurst or Copiah County. Built by DuQuan Tillman Solutions.
