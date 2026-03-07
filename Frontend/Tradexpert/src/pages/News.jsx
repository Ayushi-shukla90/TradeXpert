// import React,{useState} from "react"
// import "./News.css"

// import{
// LineChart,
// Line,
// XAxis,
// YAxis,
// Tooltip,
// ResponsiveContainer
// }from"recharts"


// /* STOCK CHART DATA */

// const appleData=[
// {time:"10",price:258},
// {time:"11",price:259},
// {time:"12",price:260},
// {time:"1",price:260.5},
// {time:"2",price:261},
// {time:"3",price:260.8},
// {time:"4",price:260.29}
// ]

// const microsoftData=[
// {time:"10",price:406},
// {time:"11",price:408},
// {time:"12",price:410},
// {time:"1",price:409},
// {time:"2",price:411},
// {time:"3",price:410.8},
// {time:"4",price:410.68}
// ]

// const amazonData=[
// {time:"10",price:216},
// {time:"11",price:217},
// {time:"12",price:218},
// {time:"1",price:219},
// {time:"2",price:220},
// {time:"3",price:219.5},
// {time:"4",price:218.94}
// ]

// const teslaData=[
// {time:"10",price:400},
// {time:"11",price:402},
// {time:"12",price:404},
// {time:"1",price:405},
// {time:"2",price:406},
// {time:"3",price:405.8},
// {time:"4",price:405.55}
// ]

// const nvidiaData=[
// {time:"10",price:178},
// {time:"11",price:180},
// {time:"12",price:182},
// {time:"1",price:183},
// {time:"2",price:184},
// {time:"3",price:183.5},
// {time:"4",price:183.34}
// ]


// /* COMPANY DATABASE */

// const stocks=[

// {
// symbol:"AAPL",
// name:"Apple Inc",
// price:"$260.29",
// change:"-0.31%",
// chart:appleData,
// open:"260.78",
// volume:"49.7M",
// cap:"4.05T",
// low:"257.25",
// high:"263.55",
// eps:"7.9",
// pe:"34.38",
// desc:"Apple is expanding AI features across iPhone and services ecosystem."
// },

// {
// symbol:"MSFT",
// name:"Microsoft",
// price:"$410.68",
// change:"+0.83%",
// chart:microsoftData,
// open:"404.44",
// volume:"39M",
// cap:"3.59T",
// low:"402.41",
// high:"411.97",
// eps:"15.99",
// pe:"30.14",
// desc:"Microsoft leads enterprise AI through Azure and Copilot products."
// },

// {
// symbol:"AMZN",
// name:"Amazon",
// price:"$218.94",
// change:"+0.08%",
// chart:amazonData,
// open:"216",
// volume:"60.9M",
// cap:"2.34T",
// low:"214.88",
// high:"220.34",
// eps:"7.08",
// pe:"30.62",
// desc:"Amazon continues strong growth with AWS cloud infrastructure."
// },

// {
// symbol:"TSLA",
// name:"Tesla",
// price:"$405.55",
// change:"+0.10%",
// chart:teslaData,
// open:"401.42",
// volume:"51.9M",
// cap:"1.43T",
// low:"399.46",
// high:"408.6",
// eps:"1.45",
// pe:"282.26",
// desc:"Tesla expands Cybertruck rollout and AI robotics development."
// },

// {
// symbol:"NVDA",
// name:"NVIDIA",
// price:"$183.34",
// change:"+0.84%",
// chart:nvidiaData,
// open:"181.16",
// volume:"198.8M",
// cap:"4.53T",
// low:"177.97",
// high:"184.01",
// eps:"4.08",
// pe:"45.63",
// desc:"Nvidia dominates global AI chip demand powering data centers."
// }

// ]


// /* NEWS */

// const marketNews=[

// {
// source:"Motley Fool",
// title:"Prediction: Nvidia could surpass major tech giants by 2030",
// time:"2 days ago"
// },

// {
// source:"Fast Company",
// title:"Magnificent Seven stocks decline amid macro uncertainty",
// time:"14 days ago"
// },

// {
// source:"Yahoo Finance",
// title:"Meta, Amazon, Microsoft and Apple dominate analyst picks",
// time:"Jan 8 2026"
// },

// {
// source:"LA Times",
// title:"Big tech earnings reveal impact of AI investments",
// time:"28 days ago"
// }

// ]


// export default function News(){

// const[selected,setSelected]=useState(stocks[0])

// return(

// <div className="newsPage">


// <h1 className="title">Latest Stock Charts</h1>


// <div className="stockButtons">

// {stocks.map((s,i)=>(

// <button
// key={i}
// onClick={()=>setSelected(s)}
// className="stockBtn"
// >

// {s.symbol}

// </button>

// ))}

// </div>



// <div className="stockCard">

// <div className="stockHeader">

// <h2>{selected.name} ({selected.symbol})</h2>

// <div className="price">

// <span className="priceValue">{selected.price}</span>

// <span className={
// selected.change.includes("+")?
// "green":"red"
// }>

// {selected.change}

// </span>

// </div>

// </div>



// <div className="chartBox">

// <ResponsiveContainer width="100%" height={300}>

// <LineChart data={selected.chart}>

// <XAxis dataKey="time"/>
// <YAxis/>
// <Tooltip/>

// <Line
// type="monotone"
// dataKey="price"
// stroke="#3b82f6"
// strokeWidth={3}
// />

// </LineChart>

// </ResponsiveContainer>

// </div>



// <div className="stats">

// <div>Open <b>{selected.open}</b></div>
// <div>Volume <b>{selected.volume}</b></div>
// <div>Market Cap <b>{selected.cap}</b></div>
// <div>Day Low <b>{selected.low}</b></div>
// <div>Day High <b>{selected.high}</b></div>
// <div>EPS <b>{selected.eps}</b></div>
// <div>P/E Ratio <b>{selected.pe}</b></div>

// </div>



// <div className="companyDesc">

// <p>{selected.desc}</p>

// </div>

// </div>



// <div className="newsSection">

// <h2>Recent Stock Market News</h2>

// {marketNews.map((n,i)=>(

// <div key={i} className="newsItem">

// <h3>{n.title}</h3>

// <p>{n.source} • {n.time}</p>

// </div>

// ))}

// </div>



// <div className="trendSection">

// <h2>Market Trend 2026</h2>

// <p>

// These companies belong to the **Magnificent Seven**, which dominate
// global markets. Analysts note increasing volatility in 2026
// as AI investment cycles reshape the tech sector.

// </p>

// </div>


// </div>

// )

// }
import React, { useState } from "react"
import "./News.css"

import {
AreaChart,
Area,
Line,
XAxis,
YAxis,
Tooltip,
CartesianGrid,
ResponsiveContainer
} from "recharts"



/* ------------------ STOCK CHART DATA ------------------ */

const appleData = [
{time:"10:00",price:258},
{time:"11:00",price:259},
{time:"12:00",price:260},
{time:"1:00",price:260.5},
{time:"2:00",price:261},
{time:"3:00",price:260.8},
{time:"4:00",price:260.29}
]

const microsoftData = [
{time:"10:00",price:406},
{time:"11:00",price:408},
{time:"12:00",price:410},
{time:"1:00",price:409},
{time:"2:00",price:411},
{time:"3:00",price:410.8},
{time:"4:00",price:410.68}
]

const amazonData = [
{time:"10:00",price:216},
{time:"11:00",price:217},
{time:"12:00",price:218},
{time:"1:00",price:219},
{time:"2:00",price:220},
{time:"3:00",price:219.5},
{time:"4:00",price:218.94}
]

const teslaData = [
{time:"10:00",price:400},
{time:"11:00",price:402},
{time:"12:00",price:404},
{time:"1:00",price:405},
{time:"2:00",price:406},
{time:"3:00",price:405.8},
{time:"4:00",price:405.55}
]

const nvidiaData = [
{time:"10:00",price:178},
{time:"11:00",price:180},
{time:"12:00",price:182},
{time:"1:00",price:183},
{time:"2:00",price:184},
{time:"3:00",price:183.5},
{time:"4:00",price:183.34}
]



/* ------------------ COMPANY DATABASE ------------------ */

const stocks = [

{
symbol:"AAPL",
name:"Apple Inc",
price:"$260.29",
change:"-0.31%",
chart:appleData,
open:"260.78",
volume:"49.7M",
cap:"4.05T",
low:"257.25",
high:"263.55",
eps:"7.9",
pe:"34.38",
desc:"Apple continues expanding its AI-powered ecosystem across iPhone, Mac and cloud services. Investors are watching upcoming hardware cycles and growth in services like Apple Pay and App Store."
},

{
symbol:"MSFT",
name:"Microsoft",
price:"$410.68",
change:"+0.83%",
chart:microsoftData,
open:"404.44",
volume:"39M",
cap:"3.59T",
low:"402.41",
high:"411.97",
eps:"15.99",
pe:"30.14",
desc:"Microsoft remains dominant in enterprise AI and cloud computing. Azure growth and AI Copilot tools integrated across Microsoft 365 are driving strong investor confidence."
},

{
symbol:"AMZN",
name:"Amazon",
price:"$218.94",
change:"+0.08%",
chart:amazonData,
open:"216",
volume:"60.9M",
cap:"2.34T",
low:"214.88",
high:"220.34",
eps:"7.08",
pe:"30.62",
desc:"Amazon continues to expand its cloud dominance through AWS while investing heavily in AI infrastructure and global logistics for e-commerce."
},

{
symbol:"TSLA",
name:"Tesla",
price:"$405.55",
change:"+0.10%",
chart:teslaData,
open:"401.42",
volume:"51.9M",
cap:"1.43T",
low:"399.46",
high:"408.6",
eps:"1.45",
pe:"282.26",
desc:"Tesla is expanding production and pushing forward with Cybertruck deliveries, autonomous driving technology, and AI robotics initiatives."
},

{
symbol:"NVDA",
name:"NVIDIA",
price:"$183.34",
change:"+0.84%",
chart:nvidiaData,
open:"181.16",
volume:"198.8M",
cap:"4.53T",
low:"177.97",
high:"184.01",
eps:"4.08",
pe:"45.63",
desc:"Nvidia dominates the AI hardware market with GPUs powering data centers, machine learning models, and global AI infrastructure."
}

]



/* ------------------ MARKET NEWS ------------------ */

const marketNews = [

{
title:"Nvidia could become the world's most valuable company by 2030",
source:"Motley Fool",
site:"https://www.fool.com",
desc:"Analysts believe Nvidia’s AI chip dominance could allow the company to surpass Apple and Microsoft in valuation.",
time:"2 days ago"
},

{
title:"Magnificent Seven stocks decline amid global uncertainty",
source:"Fast Company",
site:"https://www.fastcompany.com",
desc:"Major tech companies experienced short-term volatility due to macroeconomic pressure and shifting investment trends.",
time:"14 days ago"
},

{
title:"Apple, Microsoft and Amazon remain analyst favorites",
source:"Yahoo Finance",
site:"https://finance.yahoo.com",
desc:"Wall Street analysts highlight mega-cap technology companies as key beneficiaries of the global AI expansion.",
time:"Jan 8 2026"
},

{
title:"Big Tech earnings reveal cost of AI infrastructure",
source:"LA Times",
site:"https://www.latimes.com",
desc:"Tech giants are spending billions on AI chips and data centers to remain competitive in the next decade.",
time:"28 days ago"
}

]



/* ------------------ COMPONENT ------------------ */

export default function News(){

const [selected,setSelected] = useState(stocks[0])

return(

<div className="newsPage">


<h1 className="title">Latest Stock Charts</h1>



{/* STOCK BUTTONS */}

<div className="stockButtons">

{stocks.map((s,i)=>(

<button
key={i}
className="stockBtn"
onClick={()=>setSelected(s)}
>

{s.symbol}

</button>

))}

</div>



{/* STOCK CARD */}

<div className="stockCard">


<div className="stockHeader">

<h2>{selected.name} ({selected.symbol})</h2>

<div className="price">

<span className="priceValue">{selected.price}</span>

<span className={selected.change.includes("+") ? "green":"red"}>
{selected.change}
</span>

</div>

</div>



{/* CHART */}

<div className="chartBox">

<ResponsiveContainer width="100%" height={350}>

<AreaChart data={selected.chart}>

<CartesianGrid strokeDasharray="3 3" opacity={0.3}/>

<XAxis dataKey="time"/>

<YAxis domain={['dataMin-2','dataMax+2']}/>

<Tooltip/>

<Area
type="monotone"
dataKey="price"
stroke="#2563eb"
fill="#93c5fd"
strokeWidth={3}
/>

<Line
type="monotone"
dataKey="price"
stroke="#1d4ed8"
strokeWidth={3}
dot={false}
/>

</AreaChart>

</ResponsiveContainer>

</div>



{/* STOCK STATS */}

<div className="stats">

<div>Open <b>{selected.open}</b></div>
<div>Volume <b>{selected.volume}</b></div>
<div>Market Cap <b>{selected.cap}</b></div>
<div>Day Low <b>{selected.low}</b></div>
<div>Day High <b>{selected.high}</b></div>
<div>EPS <b>{selected.eps}</b></div>
<div>P/E Ratio <b>{selected.pe}</b></div>

</div>



<div className="companyDesc">

<p>{selected.desc}</p>

</div>

</div>



{/* NEWS SECTION */}

<div className="newsSection">

<h2>Recent Stock Market News</h2>

{marketNews.map((n,i)=>(

<a
key={i}
href={n.site}
target="_blank"
rel="noreferrer"
className="newsItem"
>

<h3>{n.title}</h3>

<p className="newsDesc">{n.desc}</p>

<span className="newsMeta">
{n.source} • {n.time}
</span>

</a>

))}

</div>



{/* MARKET TREND */}

<div className="trendSection">

<h2>Market Trend 2026</h2>

<p>

Major technology companies including
Apple,
Microsoft,
Amazon,
Tesla,
and
NVIDIA
belong to the “Magnificent Seven”, which dominate global equity markets.

However analysts note increased volatility in 2026 as AI infrastructure spending
and macroeconomic factors influence investor sentiment.

</p>
<br/>

<div className="trendGrid">

<div className="trendCard">
<h3>🤖 AI Investment Boom</h3>
<p>
Artificial intelligence continues to dominate global markets.
Companies like NVIDIA, Microsoft, and Amazon are investing
billions into AI infrastructure and data centers. Demand for
AI chips, generative AI models, and automation tools is
accelerating rapidly.
</p>
</div>

<div className="trendCard">
<h3>☁️ Cloud Computing Growth</h3>
<p>
Cloud platforms such as AWS, Azure, and Google Cloud are
seeing increasing enterprise demand. Businesses are shifting
their workloads to cloud infrastructure to support AI
development, big data processing, and remote applications.
</p>
</div>

<div className="trendCard">
<h3>🚗 Electric Vehicle Expansion</h3>
<p>
The EV industry is expanding globally with Tesla leading
innovation in battery technology and autonomous driving.
Traditional automakers are also accelerating EV production
to compete in the rapidly evolving transportation market.
</p>
</div>

<div className="trendCard">
<h3>⚡ Semiconductor Supercycle</h3>
<p>
Semiconductor demand is surging due to AI chips,
data centers, gaming GPUs, and automotive electronics.
NVIDIA, AMD, and other chip makers are benefiting
from the global demand for high-performance processors.
</p>
</div>

<div className="trendCard">
<h3>🏦 Interest Rate Influence</h3>
<p>
Global central banks continue adjusting interest rates
to control inflation. Changes in rates directly impact
technology stocks, growth companies, and overall
investor sentiment in financial markets.
</p>
</div>

<div className="trendCard">
<h3>📊 Retail Investor Activity</h3>
<p>
Retail trading participation remains strong due to
easy access through mobile trading apps and social
media driven market discussions. This has increased
short-term volatility in many popular tech stocks.
</p>
</div>

</div>

</div>



</div>

)

}