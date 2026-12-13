# Headstart Play and Daycare Center (Bukluran) Website

A static website (HTML, CSS, vanilla JavaScript). No backend needed.

## Folder structure

```
headstart-community/
├── index.html          <- the page content
├── css/style.css       <- colors, layout, responsive rules
├── js/script.js        <- mobile menu, scroll effects, gallery viewer
└── assets/images/      <- hero.svg + gallery-1..6.svg (placeholders)
```

## Run locally in VS Code

1. Unzip the folder, then in VS Code choose **File > Open Folder** and pick `headstart-community`.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and choose **Open with Live Server**. The site opens in your browser and refreshes when you save.

(Double-clicking `index.html` also works, but Live Server is nicer.)

## Replace the placeholder images

1. Copy your photo into `assets/images/` (for example `event-1.jpg`).
2. In `index.html`, find the image and change `src="assets/images/gallery-1.svg"` to `src="assets/images/event-1.jpg"`. Update the `alt` text too.
3. Tip: keep photos under about 300 KB (resize to about 1200 px wide) so the site loads fast.
4. Hero photo: change `assets/images/hero.svg` the same way.

## Fill in the contact placeholders

In `index.html`, search for `TODO` in the Contact section. Replace the Facebook and phone placeholders with the real details. Only add information that is real.

## Volunteer form

The Google Form is embedded and also linked by a button, using your original form URL. Responses keep going to the same form.
If the embedded form looks blank, check that the form is set to accept responses and is not restricted to signed-in users in an organization.

## Publish on GitHub Pages

1. Create a GitHub repository and upload everything inside `headstart-community` (so `index.html` is at the top level).
2. Go to **Settings > Pages**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, then Save.
3. After a minute, your site is live at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.

All file paths are relative, so it works at that address without changes.
