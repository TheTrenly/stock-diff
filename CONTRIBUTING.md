# Contributing to Stock Diff

## Test the app

Open index.html in a current browser. No installation or build is needed. Choose **Try sample data**, then filter to **Discrepancies**. You should see 4 of the 5 SKUs. Switch to Russian, check the selection again and export it. If you have a camera, try reading a non-sensitive test EAN and check the digits before confirming.

Report actual results in [Issues](https://github.com/TheTrenly/stock-diff/issues/new/choose). Keep company records, personal data and real stock exports out of public reports. Replace values with a minimal fictional example. For a sensitive security concern, use GitHub private vulnerability reporting if available and do not post exploit details publicly.

## Propose a change

1. Fork the repository, create a branch and reproduce the problem.
2. Keep the offline application in index.html. Avoid network calls and preserve both languages.
3. Add a regression test in test.cjs for changes to calculations or file handling.
4. Run `node --test test.cjs` with Node.js 20 or newer. Check the sample in a browser and verify leading zeros, signed deltas and missing items.
5. Open a pull request describing the user-facing change, tests and remaining limitations. Use synthetic data for screenshots.

Changes are contributed under the repository's MIT license.
