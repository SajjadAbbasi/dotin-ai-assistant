# Trx Message Producer

A React + TypeScript client that reads `mapping-values.txt`, collects transaction field values, and sends them to a configured API as JSON keyed by numeric codes.

## Setup

```bash
cd trx-message-producer
npm install
cp .env.example .env
```

Edit `.env`:

```env
VITE_AI_API_SERVICE_URL=https://api-address:api-port/path-to-service
```

Edit `public/mapping-values.txt` (or place the file in the app working directory for your deployment):

```txt
101:TrxAmount
102:TrxId
103:CustomerName
104:CustomerId
```

## Run

```bash
npm run dev
```

## Behavior

- Each `code:key` line renders as a form field.
- Use the **Array of strings** checkbox to switch between a single string input and multiple string inputs.
- Checkbox choices are stored in `localStorage` and restored on the next visit.
- **Send** validates input, maps keys to codes, and POSTs JSON like:

```json
{
  "101": "12000",
  "102": "1112",
  "103": "John",
  "104": "1111114"
}
```

Array fields are sent as JSON arrays, for example `"103": ["John", "Jane"]`.

## Build

```bash
npm run build
npm run preview
```

After build, keep `mapping-values.txt` alongside the deployed app if your hosting setup serves static files from the working directory.
