# Hugging Beetle

Static English and Korean website for huggingbeetle.com. Use Node.js 24 and npm.

1. Run `npm ci` and `npm run build`. Only Manrope is installed. Its font and license are copied into dist.
2. Run `npm run preview` with Python 3. Rebuild after editing.
3. With Python Playwright and /usr/bin/chromium available, run `python3 check.py` in a second terminal. Screenshots go to preview/.

Edit the apps list in build.mjs for new app cards. Keep artwork in assets/.
Before release, verify the privacy draft against the Android release, replace TODOs in both languages, confirm support details and review noindex.

## GitHub Pages

After approval, put the sources on main, choose GitHub Actions for Pages and manually run Publish website from main. Pushes do not deploy. Only dist is uploaded. Relative links work at the repository subpath and at a domain root. Canonical and language metadata target https://huggingbeetle.com/ in anticipation of domain setup. If publishing at another URL, adjust domain in build.mjs first. Domain verification, DNS and HTTPS are separate settings.
