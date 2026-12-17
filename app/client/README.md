# React linting

Use Node 24.4 or newer. Run these commands from `app/client` to reproduce the pull request checks.

```sh
npm ci --ignore-scripts
npm run lint
npm run test:lint
```

[Oxlint](https://oxc.rs/docs/guide/usage/linter/rules) checks JavaScript, TypeScript and JSX, including TSX. The [configuration](.oxlintrc.json) catches conditional Hooks, missing effect dependencies, missing or unstable list keys, duplicate props, raw HTML injection, explicit `any` and accessibility mistakes. Warnings and unused disable comments fail the check.

The tag preference rule is off so loading and retry messages can use [`role="status"` on a paragraph](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA22). The other accessibility checks still apply.

`test:lint` checks a temporary TSX component with deliberate mistakes, so CI verifies the React rules even before the first application component lands.
