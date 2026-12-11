# Publish the MainSound site

GitHub Pages, from this folder, on branch `main`:

1. Push the repository to GitHub, account `AlexWolf270380` (public release repo planned: `AlexWolf270380/mainsound`).
2. In the repository: Settings → Pages → Build and deployment → Deploy from a branch.
3. Branch: `main`. Folder: `/docs`. Save.
4. `docs/.nojekyll` is already here, so Pages serves the HTML as-is and does not run Jekyll.

The site URL will be `https://alexwolf270380.github.io/mainsound/` if the repo is named `mainsound`. Open `index.html`, `terms.html`, `privacy.html`, and `refund.html`, and click every footer link before sending the URL to Paddle.

Do not submit the site until the placeholders below are replaced. Search the repo for each token.

| Placeholder | Where it occurs |
| --- | --- |
| `TODO_GITHUB_RELEASES_URL` | `docs/index.html` — HTML comment above the download link, and the visible download link text. `href` is `#download` until replaced. |
| `TODO_SUPPORT_EMAIL` | `docs/index.html` footer. `docs/terms.html` contact paragraph and footer. `docs/privacy.html` “Who we are”, the retention paragraph, the Contact section, and the footer. `docs/refund.html` “How to ask” and footer. Each one is a `mailto:` link whose text is the token. |
| `TODO_PADDLE_CHECKOUT` | `docs/index.html` — HTML comment above the buy link. The link is `href="#buy"` until that comment’s URL replaces it. |
| `TODO_GITHUB_USERNAME` | Filled: GitHub account is `AlexWolf270380`. |

The buy link stays a placeholder on purpose. In the app, Buy opens the worker `/buy` URL with the device code. A public checkout that does not receive that code cannot attach the license to the phone. Point `TODO_PADDLE_CHECKOUT` at the live checkout only after that hand-off is decided.

No APK is published from this folder.
