# Hà My Portfolio

React portfolio with an offline photo editor and a read-only website.

- Run `npm ci` and `npm run build` with Node.js 22.
- Open `index.html` locally to select photos. The editor saves photos in browser storage.
- Use the HTML download button for a standalone copy with photos.
- Edit `src/content.js` for copy, `src/photos.jsx` for frames and `frames.css` for their layout.
- The public build is `ha-my-portfolio/index.html`. It keeps empty frames visible, hides editing controls and omits the birth date. Local browser photos are excluded.
- Deploy only the public build directory. Never commit Vercel credentials or personal access tokens.
