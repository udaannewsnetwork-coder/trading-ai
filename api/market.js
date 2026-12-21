// Vercel serverless proxy for public market-data endpoints.
// Yahoo Finance chart is unofficial; use only as an indicative feed.
// Binance public market-data endpoints do not require API keys.
// Frankfurter rates are reference rates updated daily, not executable FX quotes.
const SYMBOLS = {
  stocks: { RELIANCE:"RELIANCE.NS", TCS:"TCS.NS", INFY:"INFY.NS", HDFCBANK:"HDFCBANK.NS", ICICIBANK:"ICICIBANK.NS", SBIN:"SBIN.NS" },
  indices: { NIFTY:"^NSEI", BANKNIFTY:"^NSEBANK" },
  commodities: { GOLD:"GC=F", SILVER:"SI=F", CRUDE:"CL=F", NATGAS:"NG=F" }
};
const CRYPTO = { BTCINR:"BTCUSDT", ETHINR:"ETHUSDT", SOLINR:"SOLUSDT", XRPINR:"XRPUSDT" };
const FX = { USDINR:["USD","INR"], EURINR:["EUR","INR"], GBPINR:["GBP","INR"], JPYINR:["JPY","INR"] };
const json = (statusCode, body) => ({ statusCode, headers:{ "Content-Type":"application/json; charset=utf-8", "Cache-Control":"s-maxage=20, stale-while-revalidate=40", "Access-Control-Allow-Origin":"*" }, body:JSON.stringify(body) });
async function get(url) {
  const r=await fetch(url,{headers:{"User-Agent":"Mozilla/5.0 TradingAI-Paper/1.0","Accept":"application/json"}});
  if(!r.ok) throw new Error("Upstream returned HTTP "+r.status);
  return r.json();
}
async function fxRate(base, quote) {
  const data=await get("https://api.frankfurter.dev/v2/rates?base="+base+"&quotes="+quote);
  const row=Array.isArray(data)?data.find(x=>x.quote===quote):null;
  if(!row || !Number.isFinite(Number(row.rate))) throw new Error("Reference FX rate unavailable");
  return Number(row.rate);
}
async function yahoo(symbol) {
  const data=await get("https://query1.finance.yahoo.com/v8/finance/chart/"+encodeURIComponent(symbol)+"?range=1d&interval=5m");
  const result=data?.chart?.result?.[0], meta=result?.meta;
  const p=Number(meta?.regularMarketPrice ?? result?.indicators?.quote?.[0]?.close?.filter(Number.isFinite).at(-1));
  if(!Number.isFinite(p)) throw new Error(data?.chart?.error?.description || "No quote returned");
  return {price:p,previousClose:Number(meta?.chartPreviousClose ?? meta?.previousClose ?? p),currency:meta?.currency || "USD",timestamp:Number(meta?.regularMarketTime || Date.now()/1000)*1000};
}
module.exports = async (req,res) => {
  const market=String(req.query.market||"").toLowerCase(), symbol=String(req.query.symbol||"").toUpperCase();
  try {
    let price, previousClose, timestamp=Date.now(), source, sourceNote, currency="INR";
    if (market==="crypto" && CRYPTO[symbol]) {
      const pair=CRYPTO[symbol];
      const q=await get("https://data-api.binance.vision/api/v3/ticker/24hr?symbol="+pair);
      const usdInr=await fxRate("USD","INR");
      price=Number(q.lastPrice)*usdInr; previousClose=Number(q.prevClosePrice)*usdInr;
      source="Binance public spot market data + Frankfurter USD/INR reference";
      sourceNote="Crypto spot quote converted from USDT to INR using a daily reference FX rate; indicative only.";
      timestamp=Number(q.closeTime)||Date.now();
    } else if (market==="forex" && FX[symbol]) {
      const [base,quote]=FX[symbol], rate=await fxRate(base,quote);
      price=rate; previousClose=rate; source="Frankfurter central-bank reference rates";
      sourceNote="Reference exchange rate, updated daily on business days; not a live executable forex quote.";
    } else if (SYMBOLS[market] && SYMBOLS[market][symbol]) {
      const q=await yahoo(SYMBOLS[market][symbol]);
      const usdInr= q.currency==="INR" ? 1 : await fxRate(q.currency,"INR");
      price=q.price*usdInr; previousClose=q.previousClose*usdInr; timestamp=q.timestamp;
      source="Yahoo Finance chart endpoint (unofficial)"+(q.currency==="INR"?"":" + Frankfurter FX reference");
      sourceNote="Indicative quote. Yahoo chart endpoint is unofficial and availability/data delay may vary.";
    } else {
      return res.status(400).json({error:"Unsupported market/symbol"});
    }
    if(!Number.isFinite(price)||price<=0) throw new Error("Invalid market price");
    return res.status(200).json({market,symbol,price,previousClose,change:price-previousClose,changePct:previousClose?(price-previousClose)/previousClose*100:0,currency,timestamp,source,sourceNote,mode:"external-indicative"});
  } catch(error) {
    return res.status(502).json({error:"Market data provider unavailable",detail:error.message,market,symbol});
  }
};
