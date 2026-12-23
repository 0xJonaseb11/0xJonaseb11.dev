# Jonas Sebera

I’m a fullstack software engineer working across Web2 and Web3. My [project archive](client/src/data/projects.js) brings together a selection of my work.

## Run locally

Use Node.js 22.12 or later in the 22.x line and npm from a checkout of the full repository.

```sh
cd client
npm ci
npm start
```

## Update the portfolio

- Edit [projects.js](client/src/data/projects.js) to change the selection. The first three projects appear on the homepage. Keep each ID and slug stable so shared links keep working.
- Edit [experience.js](client/src/data/experience.js) to update roles and dates.
- Replace the single PDF directly inside `assets/` to update the résumé. Its filename can change. Restart the development server after a rename or rebuild for production.
- The résumé opens in the page at `#resume`. The browser receives a public copy of the entire PDF. Review personal information before publishing.

See the [client notes](client/README.md) for tests, deployment and image conventions.

[Email](mailto:sebejaz99@gmail.com) · [GitHub](https://github.com/0xJonaseb11) · [LinkedIn](https://www.linkedin.com/in/jonassebera/)
