# Hugging Beetle

Static English and Korean website for huggingbeetle.com. Use Node.js 24 and npm.

1. Run `npm ci` and `npm run build`. Only Manrope is installed. Its font and license are copied into dist.
2. Run `npm run preview` with Python 3. Rebuild after editing.
3. With Python Playwright and /usr/bin/chromium available, run `python3 check.py` in a second terminal. Screenshots go to preview/.

Edit the apps list in build.mjs for new app cards. Keep artwork in assets/.

## Privacy review before publication

- Set `operatorName` in `privacy.mjs` to the verified legal name after registration. Set `effectiveDate` at publication. Both languages use these fields.
- Check ImprovMX and Gmail agreements, actual processing locations, log and backup retention, deletion schedules and roles. Determine whether processing on behalf of the operator or international transfers require disclosures, a legal basis or consent. Document applicable recipients, countries, data, timing, method, purpose, retention and refusal procedures in both languages.
- Verify deletion of support data within one year of resolution and document any statutory exceptions, applicable processing grounds and privacy contact requirements.
- Compare the Android release permissions, SDKs, network behavior and Play Data safety answers with the policy. Verify access from the app and the public policy URLs.
- Keep the draft labels and noindex until review is complete. Update both language versions, metadata, app links and draft checks together at approval.

## GitHub Pages

After approval, put the sources on main, choose GitHub Actions for Pages and manually run Publish website from main. Pushes do not deploy. Only dist is uploaded. Relative links work at the repository subpath and at a domain root. Canonical and language metadata target https://huggingbeetle.com/ in anticipation of domain setup. If publishing at another URL, adjust domain in build.mjs first. Domain verification, DNS and HTTPS are separate settings.
