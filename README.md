# Trading AI — Multi-Market Paper Trading MVP

A browser-based paper-trading practice terminal across Indian Stocks, NIFTY/BANKNIFTY, Crypto, Forex and Commodities. No broker connection and no real orders.

## Features
- ₹100,000 virtual starting balance, paper BUY/SELL positions, P&L, history and kill switch
- Market groups with a symbol selector and chart
- Optional external indicative market quotes through a Vercel serverless API route
- Clear DEMO / EXTERNAL / STALE status and source labels
- Browser local storage for practice account

## Market-data status
- Indian stocks and indices: unofficial Yahoo Finance chart endpoint; may be delayed or unavailable.
- Crypto: Binance public spot market-data endpoint, converted to INR using Frankfurter's daily USD/INR reference rate.
- Forex: Frankfurter central-bank reference rates (daily, not live executable quotes).
- Commodities: Yahoo Finance futures quotes converted to INR using daily reference FX rates; not MCX quotes.
- All external prices are indicative only. When an upstream provider fails, the app labels the feed as stale/demo instead of claiming the price is live.

## Run and deploy
Open `index.html` for demo mode. To use `/api/market`, deploy the repository on Vercel (serverless function). No API keys are required for this first version. A static host or local file cannot run the Vercel API route.

## Not implemented yet
Native Android screen sharing, camera chart capture and transparent background monitoring are future work. This app has no real trading, broker API, order routing, or exchange-certified feed. Instrument quantities are generic practice units; lot sizes, margin, fees and slippage are not modelled.

Educational software only, not investment advice. Never enter broker credentials or API secrets into this prototype.
