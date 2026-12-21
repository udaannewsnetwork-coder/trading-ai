# Trading AI — Paper Trading MVP

A beginner-friendly trading research dashboard. This first version is a local, simulated paper-trading prototype. It does not connect to a broker, place real orders, or provide live market prices.

## Included in v0.1
- Simulated market candles and demo trend view
- Editable watchlist
- Paper buy/sell orders with virtual ₹100,000 balance
- Open positions, unrealized P&L, and trade history
- Basic order validation, optional stop-loss/take-profit fields, and kill switch
- Android permission/integration notes for future screen and camera analysis

## Run
No build tools or API keys required. Clone/download this repository and open `index.html` in a modern browser.

## Limitations
- Demo data only; no exchange feed is connected.
- Paper trading only; no broker or live-order execution exists.
- No screen or camera capture. Future Android capture must use explicit system permission and visible user controls.
- Data is stored in browser local storage and may be erased by clearing browser data.

## Roadmap
1. Test paper-trading workflow and risk controls.
2. Add a documented market-data provider with clear delayed/live status.
3. Add indicators and configurable alerts.
4. Build an Android companion with user-started MediaProjection and optional camera capture.
5. Consider broker integration only after security review and explicit confirmation.

Educational software only, not investment advice. Trading can cause losses. Never enter passwords, API secrets, or broker credentials into this prototype.
