# Amarnad M S — Engineering portfolio

Open index.html directly for the portfolio. For a local development server, run `python -m http.server 8000` in this directory and visit http://localhost:8000. The site uses plain HTML, CSS perspective and browser JavaScript. No package installation, build command, credentials or environment variables are needed.

## Editing
- Edit the hero, education, skills, professional journey and contact links in index.html. Change visual styling in style.css and profile.css.
- Edit the project records at the start of projects.js. Each record provides the displayed title, category, summary, case notes, cover mark, cover colour and optional repository name under amaroo74.
- Replace chip.svg with an optimized personal cutout when available and update the image description and caption in index.html.
- Replace resume.pdf with a version approved for public sharing. The contact section uses the approved email, LinkedIn and GitHub. Update its mailto link to change the email destination.
- For a custom domain, add a canonical URL, an absolute social-preview URL and a sitemap referencing the production origin.

## Deploying
Use a new GitHub repository for this portfolio. From this directory run git init, git add ., git commit -m "Add engineering portfolio", then set the origin to that new repository and push the branch. In Vercel, import that repository, choose Other, set the output directory to the repository root (.), leave the build command empty and deploy when ready to publish.


