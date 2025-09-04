# Fix ESLint Deployment Errors - TODO

## Tasks to Complete:

- [x] Fix unescaped quotes in `src/app/about/page.tsx` (8 instances)

  - [x] Line 24: "grandmother's" → "grandmother&apos;s"
  - [x] Line 28: "we've" → "we&apos;ve"
  - [x] Line 29: "community's" → "community&apos;s"
  - [x] Line 33: "Mrs. Nguyen's" → "Mrs. Nguyen&apos;s"
  - [x] Line 83: "we'd" → "we&apos;d"
  - [x] Line 97: "Mrs. Nguyen's" → "Mrs. Nguyen&apos;s"
  - [x] Line 121: "you'll" → "you&apos;ll"
  - [x] Line 133: "VietRoll's" → "VietRoll&apos;s"

- [x] Fix unescaped quotes in `src/app/contact/page.tsx` (2 instances)

  - [x] Line 35: "We'd" → "We&apos;d"
  - [x] Line 16: "We'll" → "We&apos;ll"

- [ ] Test build locally
- [ ] Verify deployment success

## Status: Ready for Testing

## Summary of Changes:

- Fixed all 10 instances of unescaped single quotes across both files
- Replaced all `'` with `&apos;` HTML entity to satisfy ESLint rule `react/no-unescaped-entities`
- No functional changes to the application, only ESLint compliance fixes
