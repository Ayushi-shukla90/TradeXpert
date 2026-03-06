import React,{useState} from "react";
import "./Dashboard.css";

import {
LineChart,
Line,
AreaChart,
Area,
CartesianGrid,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer
} from "recharts";

/* PORTFOLIO CHART */

const chartData=[
{date:"Feb 4",value:110000},
{date:"Feb 8",value:112000},
{date:"Feb 12",value:113200},
{date:"Feb 16",value:110914},
{date:"Feb 20",value:111200},
{date:"Feb 24",value:113900},
{date:"Feb 28",value:115000},
{date:"Mar 5",value:114800}
];

/* MARKET MOVERS */

const gainers=[
{name:"AMD",price:"$168.90",change:"+3.18%"},
{name:"BA",price:"$195.60",change:"+1.98%"},
{name:"AMZN",price:"$178.25",change:"+1.97%"},
{name:"DIS",price:"$112.38",change:"+1.95%"}
];

const losers=[
{name:"TSLA",price:"$248.42",change:"-2.04%"},
{name:"PYPL",price:"$62.85",change:"-1.44%"},
{name:"GOOGL",price:"$141.80",change:"-0.86%"},
{name:"META",price:"$505.75",change:"-0.63%"}
];

/* MARKET NEWS */

const news=[
{title:"Apple unveils new AI features for iPhone",source:"Reuters",time:"2h ago"},
{title:"NVIDIA beats expectations with AI demand",source:"Bloomberg",time:"4h ago"},
{title:"Fed signals potential rate cut",source:"CNBC",time:"5h ago"},
{title:"Tesla expands Cybertruck deliveries",source:"TechCrunch",time:"6h ago"}
];

/* COMPANY DATABASE */

const companies=[

{
symbol:"AAPL",
name:"Apple",
price:189.84,
avg:175.50,
shares:15,
sector:"Technology",
desc:"Apple develops consumer electronics including iPhone, Mac and iPad.",
data:[
{d:"Mon",v:180},
{d:"Tue",v:182},
{d:"Wed",v:185},
{d:"Thu",v:187},
{d:"Fri",v:189}
],
news:["Apple launches new AI features","iPhone sales grow globally"]
},

{
symbol:"MSFT",
name:"Microsoft",
price:378.91,
avg:355,
shares:8,
sector:"Cloud",
desc:"Microsoft builds Windows OS, Azure cloud and enterprise software.",
data:[
{d:"Mon",v:360},
{d:"Tue",v:365},
{d:"Wed",v:370},
{d:"Thu",v:375},
{d:"Fri",v:378}
],
news:["Azure cloud demand increases","Microsoft invests in AI"]
},

{
symbol:"NVDA",
name:"NVIDIA",
price:875.28,
avg:780,
shares:5,
sector:"AI Chips",
desc:"NVIDIA leads GPU and AI accelerator market.",
data:[
{d:"Mon",v:820},
{d:"Tue",v:835},
{d:"Wed",v:845},
{d:"Thu",v:860},
{d:"Fri",v:875}
],
news:["NVIDIA dominates AI chips","Data center revenue rises"]
},

{
symbol:"AMZN",
name:"Amazon",
price:178.25,
avg:165,
shares:12,
sector:"Ecommerce",
desc:"Amazon runs the world's largest ecommerce and AWS cloud.",
data:[
{d:"Mon",v:170},
{d:"Tue",v:172},
{d:"Wed",v:174},
{d:"Thu",v:176},
{d:"Fri",v:178}
],
news:["Amazon drone delivery expands","AWS cloud demand rises"]
},

{
symbol:"TSLA",
name:"Tesla",
price:248.42,
avg:260,
shares:7,
sector:"EV",
desc:"Tesla builds electric vehicles and energy storage products.",
data:[
{d:"Mon",v:270},
{d:"Tue",v:260},
{d:"Wed",v:255},
{d:"Thu",v:250},
{d:"Fri",v:248}
],
news:["Cybertruck deliveries increase","Tesla opens new factory"]
}

];

export default function Dashboard(){

const[selected,setSelected]=useState(companies[0]);
const[watchlist,setWatchlist]=useState([]);

function calcPL(c){
const invest=c.avg*c.shares
const current=c.price*c.shares
return(current-invest).toFixed(2)
}

function addWatch(stock){
if(!watchlist.includes(stock))
setWatchlist([...watchlist,stock])
}

return(

<div className="dashboard">

{/* NAVBAR */}

<div className="navbar">

<div className="logo">SB Stocks</div>

<div className="navlinks">
<span>Dashboard</span>
<span>Markets</span>
<span>Portfolio</span>
<span>Watchlist</span>
<span>Orders</span>
</div>

<div className="user">
<span className="market">Market Open</span>
<span className="avatar">D</span>
</div>

</div>

{/* TICKER */}

<div className="ticker">
<span>S&P 500 5218.19 +0.35%</span>
<span>NASDAQ 16388.24 +0.55%</span>
<span>Dow Jones 39069.11 -0.11%</span>
<span>VIX 13.45 -5.75%</span>
</div>

<div className="container">

<h1 className="title">Dashboard</h1>
<p className="subtitle">Paper Trading • Virtual Portfolio</p>

{/* CARDS */}

<div className="cards">

<div className="card">
<h4>Portfolio Value</h4>
<h2>$114,878</h2>
<p className="green">+$342 today</p>
</div>

<div className="card">
<h4>Total Return</h4>
<h2>$872</h2>
<p className="green">+6.23%</p>
</div>

<div className="card">
<h4>Cash</h4>
<h2>$100,000</h2>
</div>

<div className="card">
<h4>Invested</h4>
<h2>$14,878</h2>
</div>

</div>

{/* PORTFOLIO CHART */}

<div className="grid">

<div className="chartCard">

<h3>Portfolio Performance</h3>

<ResponsiveContainer width="100%" height={300}>

<LineChart data={chartData}>

<XAxis dataKey="date"/>
<YAxis/>
<Tooltip/>

<Line
type="monotone"
dataKey="value"
stroke="#16a34a"
strokeWidth={3}
/>

</LineChart>

</ResponsiveContainer>

</div>

{/* NEWS */}

<div className="newsCard">

<h3>Market News</h3>

{news.map((n,i)=>(
<div key={i} className="newsItem">
<h4>{n.title}</h4>
<p>{n.source} • {n.time}</p>
</div>
))}

</div>

</div>

{/* GAINERS LOSERS */}

<div className="movers">

<div className="moverCard">

<h3>Top Gainers</h3>

{gainers.map((g,i)=>(
<div key={i} className="stockRow">
<span>{g.name}</span>
<span>{g.price}</span>
<span className="green">{g.change}</span>
</div>
))}

</div>

<div className="moverCard">

<h3>Top Losers</h3>

{losers.map((g,i)=>(
<div key={i} className="stockRow">
<span>{g.name}</span>
<span>{g.price}</span>
<span className="red">{g.change}</span>
</div>
))}

</div>

</div>

{/* TRENDING COMPANIES */}

<h2>Trending Companies</h2>

<div className="companyButtons">

{companies.map((c,i)=>(
<button key={i} onClick={()=>setSelected(c)}>
{c.symbol}
</button>
))}

</div>

{/* COMPANY DETAILS */}

<div className="companySection">

<h3>{selected.name}</h3>

<p><b>Sector:</b> {selected.sector}</p>
<p>{selected.desc}</p>

<p><b>Price:</b> ${selected.price}</p>
<p><b>Shares:</b> {selected.shares}</p>
<p><b>Avg Cost:</b> ${selected.avg}</p>

<p className={calcPL(selected)>0?"green":"red"}>
P/L : ${calcPL(selected)}
</p>

{/* COMPANY CHART */}

<ResponsiveContainer width="100%" height={250}>

<AreaChart data={selected.data}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="d"/>
<YAxis/>
<Tooltip/>

<Area
type="monotone"
dataKey="v"
stroke="#3b82f6"
fill="#bfdbfe"
/>

</AreaChart>

</ResponsiveContainer>

{/* COMPANY NEWS */}

<h4>Company News</h4>

{selected.news.map((n,i)=>(
<p key={i}>• {n}</p>
))}

</div>

{/* HOLDINGS */}

<div className="holdings">

<h2>Holdings</h2>

<table>

<thead>
<tr>
<th>Stock</th>
<th>Shares</th>
<th>Avg</th>
<th>Current</th>
<th>Value</th>
<th>P&L</th>
</tr>
</thead>

<tbody>

{companies.map((c,i)=>{

const value=(c.price*c.shares).toFixed(2)
const pnl=calcPL(c)

return(

<tr key={i}>
<td>{c.symbol}</td>
<td>{c.shares}</td>
<td>${c.avg}</td>
<td>${c.price}</td>
<td>${value}</td>
<td className={pnl>0?"green":"red"}>${pnl}</td>
</tr>

)

})}

</tbody>

</table>

</div>

{/* PORTFOLIO ALLOCATION */}

<div className="extraSection">

<h2>Portfolio Allocation</h2>

<ResponsiveContainer width="100%" height={300}>

<AreaChart data={companies.map(c=>({
name:c.symbol,
value:c.price*c.shares
}))}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="name"/>
<YAxis/>
<Tooltip/>

<Area
type="monotone"
dataKey="value"
stroke="#6366f1"
fill="#c7d2fe"
/>

</AreaChart>

</ResponsiveContainer>

</div>
{/* SECTOR DISTRIBUTION */}

<div className="extraSection">

<h2>Sector Distribution</h2>

<div className="sectorGrid">

{companies.map((c,i)=>(

<div key={i} className="sectorCard">

<h4>{c.sector}</h4>

<p>{c.symbol}</p>

<p>${c.price}</p>

</div>

))}

</div>

</div>
{/* WATCHLIST */}

<div className="extraSection">

<h2>Watchlist</h2>

<div className="watchButtons">

{companies.map((c,i)=>(
<button key={i} onClick={()=>addWatch(c.symbol)}>
Add {c.symbol}
</button>
))}

</div>

<div className="watchList">

{watchlist.map((w,i)=>(

<div key={i} className="watchItem">

{w}

</div>

))}

</div>

</div>
{/* TRADING SIMULATOR */}

<div className="extraSection">

<h2>Paper Trading</h2>

<select className="tradeSelect">

{companies.map((c,i)=>(
<option key={i}>{c.symbol}</option>
))}

</select>

<input
type="number"
placeholder="Shares"
className="tradeInput"
/>

<div className="tradeButtons">

<button className="buyBtn">Buy</button>

<button className="sellBtn">Sell</button>

</div>

</div>
{/* MARKET SENTIMENT */}

<div className="extraSection">

<h2>Market Sentiment</h2>

<div className="sentiment">

<div className="bullish">
<p>Bullish</p>
<h3>68%</h3>
</div>

<div className="neutral">
<p>Neutral</p>
<h3>21%</h3>
</div>

<div className="bearish">
<p>Bearish</p>
<h3>11%</h3>
</div>

</div>

</div>
{/* UPCOMING EARNINGS */}

<div className="extraSection">

<h2>Upcoming Earnings</h2>

<div className="earnings">

<div>
<h4>AAPL</h4>
<p>April 25</p>
</div>

<div>
<h4>NVDA</h4>
<p>May 2</p>
</div>

<div>
<h4>MSFT</h4>
<p>May 10</p>
</div>

</div>

</div>
{/* ANALYST RATINGS */}

<div className="extraSection">

<h2>Analyst Ratings</h2>

<table>

<thead>
<tr>
<th>Company</th>
<th>Buy</th>
<th>Hold</th>
<th>Sell</th>
</tr>
</thead>

<tbody>

<tr>
<td>AAPL</td>
<td className="green">24</td>
<td>6</td>
<td className="red">2</td>
</tr>

<tr>
<td>NVDA</td>
<td className="green">31</td>
<td>4</td>
<td className="red">1</td>
</tr>

<tr>
<td>MSFT</td>
<td className="green">28</td>
<td>5</td>
<td className="red">0</td>
</tr>

</tbody>

</table>

</div>
{/* GLOBAL MARKETS */}

<div className="extraSection">

<h2>Global Markets</h2>

<div className="globalMarkets">

<div>
<h4>🇺🇸 S&P 500</h4>
<p className="green">+0.35%</p>
</div>

<div>
<h4>🇯🇵 Nikkei</h4>
<p className="green">+0.71%</p>
</div>

<div>
<h4>🇬🇧 FTSE 100</h4>
<p className="red">-0.22%</p>
</div>

</div>

</div>

</div>

</div>

);

}