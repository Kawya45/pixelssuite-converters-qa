# PixelsSuite Converters – QA Report & Playwright Automation

Manual and automated testing of the **Converters module** of the PixelsSuite web application. It covers four unit-conversion tools, checking calculation accuracy, page layout, input validation and the Reset function. The automation is written in **Playwright with TypeScript** and runs on **Chromium, Firefox and WebKit**.

**29 test cases · 48 automated runs (16 tests × 3 browsers) · 100% passed · 0 defects**

---

## Results at a Glance

| Type | Tests | Passed | Failed |
|---|:---:|:---:|:---:|
| Manual + documented test cases (T001–T029) | 29 | 29 | 0 |
| Playwright – Chromium | 16 | 16 | 0 |
| Playwright – Firefox | 16 | 16 | 0 |
| Playwright – WebKit | 16 | 16 | 0 |

The full report with every test case and the execution screenshots is here: [QA Report (PDF)](reports/QA_Report_Converters_Manual_and_Playwright.pdf).

## Tools Tested

| Tool | URL |
|---|---|
| Fahrenheit to Celsius | https://pixelssuite.com/fahrenheit-to-celsius |
| CM to Feet | https://pixelssuite.com/cm-to-feet |
| Feet to CM | https://pixelssuite.com/feet-to-cm |
| KM to Miles | https://pixelssuite.com/km-to-miles |

## What I Tested

- **Page layout:** heading, input fields, output fields and the Reset button are visible
- **Conversion accuracy:** known values such as 32 °F = 0 °C, 212 °F = 100 °C, 30.48 cm = 1 ft and 100 km ≈ 62.14 miles
- **Boundary values:** 0 °F, −40 °F (where Fahrenheit equals Celsius) and body temperature 98.6 °F
- **Reset:** the fields are cleared after clicking Reset (checked manually)
- **Input validation:** letters are not accepted in the numeric fields (manual testing)
- **Floating-point behaviour:** 1.60934 km shows ≈ 0.999997 miles, which is expected rounding and not a defect

## Playwright Automation

The 16 automated tests are in [`tests/converters.spec.ts`](tests/converters.spec.ts). For each of the four tools there is one page-load test, one or two conversion tests and one Reset test.

- A shared helper, `typeAndConvert`, types a value into a field, one character at a time, and waits for the result
- Conversions are checked with `toBeCloseTo()` to allow for rounding
- The Reset tests click the Reset button (see *Limitations & Next Steps* below)

### Run the tests
```bash
npm install
npx playwright install
npm test                  # Chromium, Firefox and WebKit
npm run test:chromium     # one browser only
npm run report            # open the HTML report
```
Node.js 18 or newer is required. The tests run against the public website, so an internet connection is needed.

## Repository Structure

```
pixelssuite-converters-qa/
├── README.md
├── reports/
│   └── QA_Report_Converters_Manual_and_Playwright.pdf
├── tests/
│   └── converters.spec.ts
├── playwright.config.ts
├── package.json
└── .gitignore
```

## Findings & Recommendations

- No defects were found. All conversion formulas, layouts and Reset functions work correctly on the four tools.
- **Suggested improvement:** show a clearer message when non-numeric input is entered.

## Limitations & Next Steps

- 16 of the 29 documented cases are automated; the rest were checked manually.
- Tests use short fixed waits after typing. Replacing them with auto-retrying assertions would make the suite more robust.
- Not yet covered: negative values on the length tools, empty input, very large numbers and keyboard-only use.
- The four automated Reset tests click the button but do not yet assert that the fields were cleared. Adding that check (for example `expect(input).not.toHaveValue(...)`) is a planned improvement; the clearing itself was verified manually.

## Author

**Kawya Jinasoma**, Computer Science student and aspiring QA Engineer
GitHub: [@Kawya45](https://github.com/Kawya45) · 

LinkedIn: www.linkedin.com/in/kawya-jinasoma-
