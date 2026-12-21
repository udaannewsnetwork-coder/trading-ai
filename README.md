# Trading AI — Multi-Market Paper Trading MVP

A browser-based practice terminal for five market groups. This version is paper-trading only and uses locally generated illustrative prices.

## Supported market groups
- **Indian Stocks:** RELIANCE, TCS, INFOSYS, HDFC BANK, ICICI BANK, SBI
- **Indices:** NIFTY 50, BANK NIFTY
- **Crypto:** BTC/INR, ETH/INR, SOL/INR, XRP/INR
- **Forex:** USD/INR, EUR/INR, GBP/INR, EUR/USD
- **Commodities:** Gold, Silver, Crude Oil, Natural Gas

## Current features
- ₹100,000 virtual starting balance
- Simulated price chart and market watch by market group
- Paper BUY/SELL positions, fractional practice quantities, position close and trade history
- Basic cash validation, optional stop-loss/take-profit input validation, and kill switch
- Browser local storage for the paper account

## Run
Open `index.html` in a modern browser. No build step or API key is required.

## Important limitations
- **No live market data:** prices are generated locally and move randomly. They are not exchange quotes and must not be used for trading decisions.
- **Not exchange-lot accurate:** quantities are practice units. Futures/options contract specifications, lot sizes, margin, fees, slippage, market sessions and corporate actions are not modelled.
- **No real trading:** there is no broker integration and no live order route.
- **No Android screen sharing, camera capture, or background monitoring yet.** These require a native Android app and explicit user permissions; a web page alone cannot silently capture another app's screen.
- Forex and commodity sample prices are illustrative labels/values, not verified conversion or exchange prices.
- Data is stored in browser local storage and may be erased by clearing browser data.

## Roadmap
1. Add reliable, documented data sources per asset class and label live vs delayed vs unavailable status.
2. Add instrument metadata (currency, exchange, lot size, tick size, trading hours) and more realistic paper fills.
3. Add charts, indicators, alerts and risk controls.
4. Build a native Android companion for user-started screen capture, optional camera chart capture, and transparent background monitoring.
5. Keep real-money execution out of scope until separately requested and designed with strong safeguards.

Educational software only, not investment advice. Trading involves risk. Never enter passwords, API secrets, or broker credentials into this prototype.
