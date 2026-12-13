# Nobi Nagar Sporting Club - Website

A static website for our local cricket and football club.
It has English and Bengali, a photo hero, a schedule filter and a join form.

Live site (after you turn on GitHub Pages):
https://mdrobiulhasanking202-svg.github.io/nobi-nagar-sporting-club/

## Files

```
index.html
style.css
script.js
README.md
images/     (your photos go here)
```

If a photo is missing, the site shows a coloured placeholder. The site still looks good.

## Turn on GitHub Pages (free hosting)

1. Open the repo: https://github.com/mdrobiulhasanking202-svg/nobi-nagar-sporting-club
2. Click **Settings**.
3. In the left menu click **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Set **Branch** to **main** and folder to **/ (root)**. Click **Save**.
6. Wait 1-2 minutes. Then open:
   https://mdrobiulhasanking202-svg.github.io/nobi-nagar-sporting-club/

All links are relative, so the site works from that address.

## Edit your club details

| What to change | Where |
| --- | --- |
| Club name, titles, tagline | `index.html` - search `EDIT HERE` |
| Bengali and English text | `script.js` - the `translations` object |
| Colours and fonts | `style.css` - the `:root` block |
| Photos | upload files into `images/` with the same names |
| Matches | `index.html` - copy one `.match-card` block |
| WhatsApp and Facebook links | `index.html` - search `wa.me` and `facebook.com` |
| Address and phone | `index.html` - the `contact-list` block |

## Add a new match

Copy one card inside `#scheduleList` and change it:

```html
<article class="match-card" data-sport="cricket">
  <span class="tag tag-cricket"><i class="fa-solid fa-baseball-bat-ball"></i> <span data-i18n="filter.cricket">Cricket</span></span>
  <h3>Nobi Nagar vs Rupsha XI</h3>
  <p class="match-meta"><i class="fa-regular fa-calendar-days"></i> 20 Dec 2026, 3:00 PM</p>
  <p class="match-meta"><i class="fa-solid fa-location-dot"></i> Nobi Nagar Ground</p>
</article>
```

Use `data-sport="cricket"` or `data-sport="football"`. The filter uses this value.

## Add your photos

1. Open the `images` folder in the repo.
2. Click **Add file** then **Upload files**.
3. Upload your photo and keep these names:
   `ground.jpg`, `team.jpg`, `player1.jpg` ... `player4.jpg`,
   `gallery1.jpg` ... `gallery4.jpg`.
4. Click **Commit changes**.

Best size: about 1200 x 800 pixels, JPG, under 300 KB each.

## The join form

The form shows a friendly message at once. It does not send data anywhere.
GitHub Pages is static, so it cannot store form data. Pick one of these:

- **WhatsApp** - change the submit button to open `https://wa.me/8801XXXXXXXXX`.
- **Formspree** - add `action="https://formspree.io/f/YOUR-ID"` and `method="POST"` to the `<form>`.
- **Google Forms** - make a form and put its link in the confirmation message.

## Notes

- Icons come from Font Awesome (CDN). Fonts come from Google Fonts. Internet is needed for both.
- The language choice is saved in the browser.
- Test on your computer: open `index.html` in a browser.
