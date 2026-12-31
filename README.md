# table-booking

Demo project for React lesson 12: unit tests and component tests with Vitest and React Testing Library.
The app lets you pre-order menu items, check free times and send a table reservation.

## Run

```bash
npm install
npm run dev
```

## Moving between steps

All steps are on `main`, one commit per step, oldest first. Forking copies them.

```bash
git log --oneline            # list the steps
git checkout ':/^step-3'     # jump to step 3 (detached HEAD, that is fine)
git checkout ':/^step-4'     # next step
git switch main              # back to the last commit
```

After each jump, the files on disk are the code of that step. Run `npm install` once, then `npm run dev` or `npm test`.

## Steps

| Step | Topic |
|---|---|
| step-1 | Install Vitest, jsdom and Testing Library, first test |
| step-2 | Unit tests for pure functions (pricing) |
| step-3 | Validation tests, fixed date |
| step-4 | Redux Toolkit reducer and selector tests |
| step-5 | Component test: the reservation form |
| step-6 | Component test with a mocked server |
| step-7 | AI generated tests and checking them by breaking the code |

## Tests

```bash
npm test          # watch mode
npm run test:run  # run once
```
