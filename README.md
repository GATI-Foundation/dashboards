# GATI Labour Market Intelligence Tools

Landing page that links every GATI Foundation labour market intelligence tool.
Plain static site: no build step, no dependencies.

## Files

```
index.html               page markup (header, hero, tools, about, contact, footer)
assets/js/tools.js       the tool list: titles, links, descriptions (edit this one)
assets/js/hub.js         splash loader, menu, rendering from tools.js
assets/css/hub.css       styles (GATI teal #006B76 / #00383E and gold #E5A812)
assets/img/              GATI logo (colour and white) and favicon
vercel.json              Vercel settings and security headers
```

## Add or change a tool

Edit `assets/js/tools.js`. Each entry becomes a row in the Tools section, a step
in the pathway strip under the hero, and a link in the footer. The pathway strip
adds a column for each tool automatically.

## Tools still in development

Set `status: "soon"` and leave `url` empty. The row, the pathway step and the
footer then show "Coming soon" and nothing links out. The Labour Supply
Dashboard (Assam first) is listed this way. At launch, add its URL, change the
status to `"official"`, `"snapshot"` or `"live"`, and update its facts.

## Cache busting

Files under `/assets` are cached for one hour. After changing a CSS or JS file,
raise the `?v=` number on its link in `index.html` so visitors get the new file.

## Deploy on Vercel

1. In Vercel, choose Add New, then Project, and import
   `GATI-Foundation/landing-page`.
2. Framework Preset: Other. Build command: leave empty. Output directory: leave empty.
3. Deploy. Every push to `main` redeploys automatically.
4. A custom domain (for example `tools.gatifoundation.org`) can be added under
   Project, Settings, Domains. Once the domain is set, change the `og:image`
   tag in `index.html` to the full URL of the image, because link previews on
   LinkedIn, WhatsApp and Slack need a full URL.
