<<<<<<< HEAD
# The Curiosity Atlas — multi-page portfolio

Open `index.html` in a browser, or host the folder on GitHub Pages / Netlify / Vercel. No build step.

| I want to…                                                                             | Edit                                                                            |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Change name, email, socials, intro, skills, projects, education, certificates, toolkit | `js/data.js` (the only content file)                                            |
| Add / remove a project                                                                 | copy or delete a `{ ... }` block in `projects`                                  |
| Add project images, GitHub and live-demo links                                         | `image`, `github`, `demo` fields; images go in `assets/projects/`               |
| Add a certificate file                                                                 | `file` field; files go in `assets/certs/`                                       |
| Replace the résumé                                                                     | overwrite `assets/resume.pdf`                                                   |
| Change colours / fonts                                                                 | `:root` variables at the top of `css/style.css`                                 |
| New section type                                                                       | add a function in `js/components.js`, use `<section data-c="name">` on any page |
| New page                                                                               | duplicate any `.html`, change `data-page`, add it to `PAGES` in `components.js` |

Anything marked `[EDIT: ...]` is a placeholder.
=======
# MY_PORTFOLIO
This is the my portfolio. Here, you will know about me.
>>>>>>> a9c9b0123a83a130b5c9b979815efa5e7b370125
