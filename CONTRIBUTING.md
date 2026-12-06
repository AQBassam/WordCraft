# Contributing to WordCraft Junior

Thank you for helping children learn English. You don't need to be a developer to help.

## Teachers and parents

Open an [issue](https://github.com/AQBassam/WordCraft/issues) to:

- report a word, spelling, definition or Arabic meaning that is wrong;
- suggest words or themes that match what your students study;
- tell us what worked or didn't in class.

You can write in English or Arabic. يمكنك الكتابة بالعربية أو الإنجليزية.

Please never post children's names, photos or other personal details in an issue.

## Developers

1. Fork the repository and create a branch.
2. `npm install`, then `npm run dev` to work locally.
3. Run `npm run lint` and `npm run build` before you open a pull request.
4. Keep pull requests small and describe what changed and why.

Words live in `src/data/vocabulary.ts`. Each entry needs a definition and sample sentence
suitable for Grades 1–4, an Arabic meaning with diacritics, and realistic common misspellings.

Keep the app free of servers, accounts, trackers and third-party requests: children use it.

By contributing, you agree that your contribution is licensed under the [MIT License](LICENSE).
