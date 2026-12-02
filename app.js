
const API='https://api.coingecko.com/api/v3';
const fmt=(n)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:n<1?6:2}).format(n);
async function loadMarkets(){
 const body=document.querySelector('#market-body'); if(!body)return;
 body.innerHTML='<tr><td colspan="5">Loading market data…</td></tr>';
 try{
  const r=await fetch(`${API}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h`);
  if(!r.ok) throw new Error(r.status===429?'API rate limit reached. Try again in a minute.':'Market data request failed.');
  const coins=await r.json();
  body.innerHTML=coins.map(c=>`<tr><td><div class="coin"><img src="${c.image}" alt=""><span>${c.name} <span class="muted">${c.symbol.toUpperCase()}</span></span></div></td><td>${fmt(c.current_price)}</td><td>${(c.price_change_percentage_24h??0)>=0?'<span class="positive">':'<span class="negative">'}${(c.price_change_percentage_24h??0).toFixed(2)}%</span></td><td>${fmt(c.market_cap)}</td><td>${fmt(c.total_volume)}</td></tr>`).join('');
  const stamp=document.querySelector('#updated');if(stamp)stamp.textContent='Market data supplied by CoinGecko · fetched '+new Date().toLocaleTimeString();
 }catch(e){body.innerHTML=`<tr><td colspan="5">${e.message} If this continues, configure a free CoinGecko Demo API key in assets/app.js.</td></tr>`;}
}
function setupConverter(){
 const amount=document.querySelector('#amount'),coin=document.querySelector('#coin'),out=document.querySelector('#converted');
 if(!amount||!coin||!out)return;
 async function convert(){
  out.textContent='Fetching price…';
  try{
   const r=await fetch(`${API}/simple/price?ids=${coin.value}&vs_currencies=usd`);
   if(!r.ok)throw new Error('Price unavailable. Try again shortly.');
   const d=await r.json();out.textContent=fmt((Number(amount.value)||0)*(d[coin.value]?.usd||0));
  }catch(e){out.textContent=e.message;}
 }
 amount.addEventListener('input',convert);coin.addEventListener('change',convert);convert();
}
document.addEventListener('DOMContentLoaded',()=>{loadMarkets();setupConverter();});
