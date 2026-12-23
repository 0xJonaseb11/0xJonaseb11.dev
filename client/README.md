# Portfolio client

The site uses React, React Router and Tailwind CSS. Vite builds the site and Vitest runs the tests. The PDF viewer and its worker load only when someone opens the résumé.

## Check and build

Run these commands from this directory after following the [setup instructions](../README.md).

```sh
npm ci --ignore-scripts --no-audit
npm audit --audit-level=moderate
npm audit signatures
npm test
npm run build
```

GitHub Actions runs these steps on pushes and pull requests. The audit includes build and test dependencies. The signature check verifies installed packages against the registry. The local `.npmrc` disables dependency install scripts.

Serve `build/` at the site root. Configure the host to serve existing files first and fall back to `index.html` for page routes. The build needs both `client/` and the repository's `assets/` directory. If the host limits the build context to the client directory, include the parent repository in the build context.

The build configuration checks that there is exactly one PDF in `../assets/` and resolves the viewer import to that file. The bundler generates a URL with a content hash. To check a release, open the résumé from a project, verify the pages and zoom controls, then close the reader to return to the project.

## Images

Keep optimized project images in `src/media/work/`. Use `<slug>-thumb.webp` for the preview and `<slug>-0.webp`, `<slug>-1.webp` and so on for the gallery, matching the order of captions in `src/data/projects.js`.

The [Kigali illustration notes](../assets/kigali-illustration.md) include the source prompt.
