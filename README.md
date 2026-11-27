# Retail Price Rounder

Upload an Excel file of barcodes and prices, round each price to the nearest 0.250, and download the result.
Everything runs in the browser. There is no server code.

## Run

Requires Node.js 20.9 or later.

```bash
npm install
npm test          # price logic + real .xlsx / .xls round-trips with 120 SKUs
npm run typecheck
npm run build     # static site in ./out
npm run dev       # http://localhost:3000
```

Commit the generated `package-lock.json` so that later deployments use the same versions.

## Deploy to Vercel

Push this folder to a Git repository, import it in Vercel and keep the detected **Next.js** defaults.
No environment variables are needed. Alternatively run `npx vercel` inside the folder.

## File format

| Row | A | B | C |
| --- | --- | --- | --- |
| 1 | Input | Input | Output |
| 2 | Barcode | Price | Rounded Price |
| 3+ | product barcode | price | leave empty (filled by the app) |

Header text is matched ignoring letter case and extra spaces.

## Rules

- Nearest multiple of 0.250; an exact halfway value goes up (1.125 → 1.250).
- 2.13 becomes 2.250. The original brief showed 2.000, which contradicts the nearest-price rule
  (and 1.38 → 1.500, the same distance from the lower point).
- Positive prices below 0.125 become 0.250, the lowest permitted price point.
- Blank price: Rounded Price is left empty and the row is listed on screen.
- Invalid price (text, zero, negative, date, error, text with commas or currency symbols):
  Rounded Price shows `Invalid price` and the row is listed on screen.
- Output is `Retail_Price_Rounded.xlsx`, columns A to C of the first worksheet, rows in their original positions.
- Barcode and price values and number formats are kept. Formulas become their last saved values.
  Fonts, colours and other styling are not copied. Long numeric barcodes are formatted to show all digits.
- Barcodes already altered by Excel before upload (leading zeros dropped, digits beyond 15 lost) cannot be recovered.
- Maximum file size: 10 MB.

## Test data

`test-data/Dummy_150_SKUs.xlsx` holds 150 dummy products for a manual upload check.
