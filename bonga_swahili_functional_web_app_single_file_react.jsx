Here’s how to run your **Bonga Swahili** site on GitHub Pages once the ZIP is ready:

---
**1. Create a GitHub Repository**
- Go to [GitHub.com](https://github.com) and create a new repository.
- Give it a name (e.g., `bonga-swahili`) and set it to Public.

**2. Upload Your Project**
- Unzip your project.
- Inside the project folder, run `npm install` to install dependencies.
- Run `npm run build` to create the production `dist` folder.
- Upload the contents of the `dist` folder to your GitHub repository.

**3. Enable GitHub Pages**
- In your repository, go to **Settings → Pages**.
- Under “Source,” select `main` branch and `/root` (or `/docs` if using that folder).
- Click Save — your site will be published at `https://yourusername.github.io/bonga-swahili/`.

**4. (Optional) Automate Deployment with GitHub Actions**
- You can add a workflow file to build and deploy automatically when you push changes.

**Pro Tip:** Vite projects need a `vite.config.js` with `base: '/bonga-swahili/'` for GitHub Pages to work correctly.

---
Do you want me to add the `vite.config.js` now so it’s ready for GitHub Pages deployment without extra tweaks?
