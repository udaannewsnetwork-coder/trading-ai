# Market data integration

The UI calls `/api/market?market=stocks&symbol=RELIANCE` (or another allowlisted market/symbol). The Vercel serverless function keeps upstream requests server-side and returns a normalized INR quote.

## Provider coverage and caveats

- Indian equities and NIFTY/BANKNIFTY: Yahoo Finance chart endpoint, using NSE symbols. This endpoint is **unofficial**, may change or block requests, and quotes may be delayed.
- Crypto: Binance public spot market-data endpoint (no API key for public market data), converted from USDT to INR using a Frankfurter USD/INR reference rate. Availability and regional access can vary.
- Forex: Frankfurter central-bank reference rates. These update daily on business days; they are **not** live trading quotes.
- Commodities: Yahoo Finance futures symbols (Gold, Silver, Crude Oil, Natural Gas), converted to INR using a daily Frankfurter FX reference rate. Indicative futures prices, not local MCX quotes.

## Safety and fallback

The browser marks each quote with its provider status. If the endpoint is unavailable, it keeps the last known quote where possible and marks the instrument as DEMO / STALE rather than pretending simulated prices are live. The paper-trading engine remains simulated and never sends orders.

## Deploy

Deploy the repository on Vercel so the `api/market.js` serverless function is available. When opened as a plain local file or on a static-only host, the API route will not run; the app will remain in clearly labelled demo mode.

No API keys are required by this initial integration. Provider terms, rate limits, data licensing, market-session coverage and regional availability still apply. This is not an exchange-certified feed.
