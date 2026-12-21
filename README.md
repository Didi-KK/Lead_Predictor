Languages: [English](README.md) | [Български](README.bg.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Русский](README.ru.md)

# LeadPredictor

A sales funnel calculator. Enter your revenue goal, average order value and response rates, and it works out how many **prospects**, **leads** and **customers** you need. The result is also shown as a monthly chart.

**Live demo:** [lead-predictor-didi.netlify.app](https://lead-predictor-didi.netlify.app)

Plain HTML, CSS and JavaScript. No framework and nothing to install.

## Files

| File | Contents |
|---|---|
| `index.html` | Page structure |
| `styles.css` | Styles and responsive rules |
| `script.js` | Calculations, chart and events |

## Running it

Open `index.html` in a browser. The three files must be in the same folder. The Montserrat font for the logo loads from Google Fonts; without internet a fallback font is used.

## How it is calculated

1. **Customers** = Revenue ÷ Average order value
2. **Leads** = Customers × 100 ÷ Lead response rate (%)
3. **Prospects** = Leads × 100 ÷ Prospect response rate (%)

All results are rounded up to whole people.

Example: 10,000 ÷ 1,000 = **10** customers; 10 × 100 ÷ 40 = **25** leads; 25 × 100 ÷ 20 = **125** prospects.

The percentages on the cards are relative to prospects (125 → 100%, 25 → 20%, 10 → 8%).

## Chart

- The campaign duration is converted to months by dividing the elapsed days by 30.4375 and rounding to the nearest whole month, with a minimum of 1.
- The chart displays up to 12 cumulative periods. Values grow evenly to the totals: period *m* of *n* is the total × *m* ÷ *n*, rounded to a whole person.
- Bar colours: customers are the lightest, leads are darker, prospects are the darkest.
- A tooltip appears on hover or touch.

## Controls

| Field | When it recalculates |
|---|---|
| Total Revenue, Avg. Order Value | After leaving the field: click outside, Tab or Enter |
| Campaign Start, Campaign End | Immediately |
| Lead Response Rate, Prospect Response Rate (1–100%) | Immediately while dragging |
| Language (English, Bulgarian, German, Spanish, Russian) | Switches the labels using a visual SVG flag selector |
| Currency (USD, EUR, BGN, GBP, RUB) | Changes the symbol in the fields |

Currency is only a symbol in the fields and does not convert amounts.

The language selector displays SVG flags for the United States (English), Bulgaria (Bulgarian), Germany (German), Spain (Spanish), and Russia (Russian).

## Responsive layout

| Width | Layout |
|---|---|
| above 860 px | Side panel, chart and three cards side by side |
| up to 860 px | Input panel in two columns above the chart, cards in a row below it |
| up to 600 px | Smaller spacing, larger chart font, cards stacked |
| up to 420 px | Inputs in a single column |

## Structure of `script.js`

- `calc()` — the formulas and the number of months
- `render()` — updates the numbers, percentages, sliders and chart
- `niceStep()` — axis step for the chart
- `tip()` — the hover tooltip
- `lang()` / `updateLanguagePicker()` / `flagSvg()` — translated UI and SVG flag selector
- `cs()` — currency symbol

## Known limitations

- Tested in Chromium only. Firefox and Safari have not been checked.
- Date fields use the browser's own format, not `08-May-2026`.
- Spacing and colours were matched by eye to the screenshot, not measured pixel by pixel.