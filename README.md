# AFIAP website

    npm install
    npm run dev

Logo: save the official file as `public/brand/afiap-logo.png`, then set `logoWidth` and `logoHeight` in `components/content.js` to its real pixel size. The logo sits on a white plate by default so navy parts stay visible; set `logoPlate: false` if the logo already works on dark navy. Until the file exists, a text wordmark shows.
Brand colors: set `navy` and `royal` in `tailwind.config.js` to the exact values from the logo.
Edit all text, partners, team, emails and social URLs in `components/content.js`.
Partner logos and team photos: put files in `public/` and set `logo` / `photo` paths.
Change the domain in `app/layout.jsx` (`metadataBase`).
