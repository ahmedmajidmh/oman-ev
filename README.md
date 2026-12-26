# Oman EV
Open index.html in a browser. Switch between Arabic and English without losing your inputs. The app works offline and sends no data.

Use your own usable battery capacity, average input power, single electricity rate in baisa/kWh and any per-session fee in OMR. The examples are illustrative. Tiered pricing and time-based fees are outside this estimate.

## Worked example
A 40 kWh battery going from 20% to 95% stores 30 kWh. At 10% losses, the charger supplies 30 / 0.9 = 33.33 kWh. At 14 baisa/kWh that costs 0.467 OMR rounded. Thirty identical sessions cost 14.000 OMR using unrounded values. Average input of 7 kW gives approximately 4 hours 46 minutes.

## Contributing
Please open an issue with anonymized inputs, expected and actual results, or a translation correction. Avoid posting receipts with personal information. For a pull request, explain the change, add a regression case and check both languages at phone and desktop widths.

Run node check.cjs for calculation tests. To run the browser suite install Python Playwright with python -m pip install playwright, run python -m playwright install chromium, then python test.py.

## Hosting
Publish the repository root on GitHub Pages from the main branch. No build step is needed.

Licensed under Apache-2.0.
