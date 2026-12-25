# honaipot

honaipot is a web application honeypot built using bolt.new, created by AI to serve as a decoy for attackers. The app is designed to mimic a real web dashboard, enticing unauthorized users to interact with fake data and download links that can be monitored for suspicious activity.

![Screenshot of the login](/Login.png)

honaipot's goal is to attract unauthorized users by presenting a login-protected dashboard with easily guessable credentials. Once logged in, users see a realistic-looking dashboard populated with fake data. Crucially, file download links on the dashboard are embedded with canary tokens—unique, trackable links that alert defenders when accessed, providing early warning of a breach or unauthorized activity.

![Screenshot of the Dashboard](/Dashboard.png)

Triggers of the Honeypot can be directly blocked using [honaiblock](https://github.com/fourframes/honaiblock).

## Setup

The canary token links are read from environment variables at build time, so they don't have to be in the repository.

| Variable | Triggered when |
|---|---|
| `VITE_CANARY_LOGO_URL` | someone opens the dashboard |
| `VITE_CANARY_DOWNLOAD_URL` | someone clicks a download |

1. Create two "Web bug / URL token" tokens on [canarytokens.org](https://canarytokens.org/generate).
2. Set both links as build variables, for example in Cloudflare Pages under **Settings > Variables and Secrets**. For local builds, copy `.env.example` to `.env`.
3. Build with `npm run build` and publish `dist`. Rebuild after every change to the variables.

Without the variables, the site still builds, but the honeypot won't alert you.

Only use the token links here, never the webhook URL of the token. Everything in these variables ends up in the public JavaScript.
