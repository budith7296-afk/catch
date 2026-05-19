import React from "react";
import "./style.css";

export default function App() {
  return (
    <div>
      <h1>Hello StackBlitz!</h1>
      <p>Start editing to see some magic happen :)</p>
    </div>
  );
}
import { useState, useEffect } from "react"
import { ShoppingCart, Search, User, Menu, X, Star, Heart, ChevronRight, Package, Truck, CheckCircle, ArrowRight, Filter, Bell, Settings, BarChart2, Users, Box, Tag, LogOut, ChevronDown, Plus, Minus, Trash2, Upload, Copy, Phone, MapPin, Shield, Zap, Award, TrendingUp, Check, RefreshCw, Clock, Home, Grid, Smartphone, Headphones, Watch, Battery, ChevronLeft, AlertCircle, Send, Eye } from "lucide-react"
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

const G = "#C9A84C"
const G2 = "#F0C060"
const BG = "#060606"
const S = "#0D0D0D"
const CARD = "#111111"
const B = "#1C1C1C"
const B2 = "#232323"
const MUTED = "#555"
const MID = "#888"

const products = [
  { id:1, name:"iPhone 15 Pro Max", brand:"Apple", condition:"Like New", storage:"256GB", color:"Natural Titanium", price:89999, orig:134900, emoji:"📱", rating:4.8, reviews:124, warranty:"6 months", badge:"HOT", stock:3, desc:"Pristine condition, Apple A17 Pro chip, 48MP camera system. Minor scratch-free, full battery health 97%. Comes with original box and accessories." },
  { id:2, name:"Samsung Galaxy S24 Ultra", brand:"Samsung", condition:"Good", storage:"512GB", color:"Titanium Black", price:72999, orig:109999, emoji:"📲", rating:4.7, reviews:89, warranty:"6 months", badge:"BEST DEAL", stock:5, desc:"Excellent condition, Galaxy AI features, 200MP camera, S Pen included. Minor cosmetic marks on frame only. Battery health 94%." },
  { id:3, name:"iPhone 14 Pro", brand:"Apple", condition:"Good", storage:"128GB", color:"Space Black", price:64999, orig:119900, emoji:"📱", rating:4.6, reviews:203, warranty:"3 months", badge:"POPULAR", stock:8, desc:"Dynamic Island, Always-On Display. Small nick on frame, screen pristine. Original charger included. Battery health 91%." },
  { id:4, name:"OnePlus 12", brand:"OnePlus", condition:"Like New", storage:"256GB", color:"Flowy Emerald", price:44999, orig:64999, emoji:"📲", rating:4.5, reviews:67, warranty:"6 months", badge:null, stock:12, desc:"Barely used, Snapdragon 8 Gen 3, Hasselblad camera, 100W fast charging. Full kit with original accessories." },
  { id:5, name:"Google Pixel 8 Pro", brand:"Google", condition:"Like New", storage:"128GB", color:"Obsidian", price:58999, orig:95999, emoji:"📱", rating:4.6, reviews:44, warranty:"6 months", badge:"NEW IN", stock:4, desc:"Google AI camera magic, 7 years updates. Temperature sensor intact. Screen and body in excellent condition." },
  { id:6, name:"iPhone 13", brand:"Apple", condition:"Fair", storage:"64GB", color:"Midnight", price:34999, orig:79900, emoji:"📱", rating:4.3, reviews:312, warranty:"3 months", badge:"BUDGET PICK", stock:15, desc:"Functional cosmetic wear, great daily driver. Screen is perfect, minor scratches on back. Battery health 86%." },
  { id:7, name:"Samsung Galaxy S23+", brand:"Samsung", condition:"Good", storage:"256GB", color:"Phantom Black", price:52999, orig:84999, emoji:"📲", rating:4.4, reviews:78, warranty:"6 months", badge:null, stock:6, desc:"Snapdragon 8 Gen 2, 50MP camera, 45W fast charge. Light marks on frame, pristine display. Battery health 93%." },
  { id:8, name:"Xiaomi 14 Ultra", brand:"Xiaomi", condition:"Like New", storage:"512GB", color:"Black", price:67999, orig:89999, emoji:"📲", rating:4.5, reviews:31, warranty:"6 months", badge:"RARE", stock:2, desc:"Leica optics, 1-inch Sony sensor, 90W HyperCharge. Hard to find used. Practically mint condition." },
]

const accessories = [
  { id:101, name:"Apple MagSafe Charger", brand:"Apple", price:3499, orig:4500, emoji:"🔌", badge:null },
  { id:102, name:"Samsung 45W Adapter", brand:"Samsung", price:1999, orig:2999, emoji:"⚡", badge:"SALE" },
  { id:103, name:"boAt Airdopes 141", brand:"boAt", price:1299, orig:2499, emoji:"🎧", badge:"HOT" },
  { id:104, name:"Apple Watch SE 2nd Gen", brand:"Apple", price:24999, orig:31900, emoji:"⌚", badge:null },
]

const revenueData = [
  { month:"Jan", revenue:145000, orders:28 },
  { month:"Feb", revenue:189000, orders:35 },
  { month:"Mar", revenue:234000, orders:44 },
  { month:"Apr", revenue:198000, orders:38 },
  { month:"May", revenue:276000, orders:52 },
  { month:"Jun", revenue:312000, orders:61 },
]

const recentOrders = [
  { id:"VHM2024001", customer:"Rahul Kumar", product:"iPhone 15 Pro Max", status:"Delivered", amount:89999, date:"15 Jun" },
  { id:"VHM2024002", customer:"Priya Sharma", product:"Samsung S24 Ultra", status:"Shipped", amount:72999, date:"16 Jun" },
  { id:"VHM2024003", customer:"Arun Reddy", product:"iPhone 14 Pro", status:"Processing", amount:64999, date:"17 Jun" },
  { id:"VHM2024004", customer:"Deepa Rao", product:"OnePlus 12", status:"Payment Pending", amount:44999, date:"17 Jun" },
  { id:"VHM2024005", customer:"Kiran Teja", product:"Pixel 8 Pro", status:"Confirmed", amount:58999, date:"18 Jun" },
]

const trackingSteps = [
  { label:"Order Placed", time:"10:30 AM, 15 Jun 2024", done:true },
  { label:"Payment Verified", time:"11:15 AM, 15 Jun 2024", done:true },
  { label:"Confirmed", time:"12:00 PM, 15 Jun 2024", done:true },
  { label:"Processing", time:"02:30 PM, 15 Jun 2024", done:true },
  { label:"Packed", time:"05:00 PM, 15 Jun 2024", done:true },
  { label:"Shipped", time:"09:00 AM, 16 Jun 2024", done:true },
  { label:"Out for Delivery", time:"Expected: Today by 7 PM", done:false, active:true },
  { label:"Delivered", time:"Pending", done:false },
]

const statusColor = s => {
  if (s === "Delivered") return { color:"#4ade80", bg:"rgba(34,197,94,0.12)", border:"rgba(34,197,94,0.3)" }
  if (s === "Shipped") return { color:"#60a5fa", bg:"rgba(59,130,246,0.12)", border:"rgba(59,130,246,0.3)" }
  if (s === "Processing" || s === "Confirmed") return { color:G, bg:"rgba(201,168,76,0.12)", border:"rgba(201,168,76,0.3)" }
  if (s === "Payment Pending") return { color:"#fb923c", bg:"rgba(251,146,60,0.12)", border:"rgba(251,146,60,0.3)" }
  return { color:MID, bg:"rgba(128,128,128,0.1)", border:"rgba(128,128,128,0.3)" }
}

const fmt = n => "₹" + n.toLocaleString("en-IN")
const disc = (p,o) => Math.round((1 - p/o)*100)

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Outfit:wght@300;400;500;600&display=swap');
  *{margin:0;padding:0;box-sizing:border-box;}
  ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#080808}::-webkit-scrollbar-thumb{background:#252525;border-radius:2px}
  .vr{background:${BG};color:#fff;font-family:'Outfit',sans-serif;min-height:100vh}
  .sy{font-family:'Syne',sans-serif}
  .gt{background:linear-gradient(135deg,${G},${G2},${G});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .gb{background:linear-gradient(135deg,${G},${G2})}
  .card{background:${CARD};border:1px solid ${B};border-radius:16px}
  .ch:hover{border-color:rgba(201,168,76,0.4)!important;transform:translateY(-3px);background:#141414!important;transition:all 0.3s}
  .ch{transition:all 0.3s;cursor:pointer}
  .bg{background:linear-gradient(135deg,${G},${G2});color:#000;font-weight:600;border:none;border-radius:12px;cursor:pointer;font-family:'Outfit',sans-serif;transition:all 0.2s}
  .bg:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(201,168,76,0.3)}
  .bo{background:transparent;color:${G};border:1px solid rgba(201,168,76,0.4);border-radius:12px;cursor:pointer;font-family:'Outfit',sans-serif;transition:all 0.2s}
  .bo:hover{background:rgba(201,168,76,0.1);border-color:${G}}
  .inp{background:#0a0a0a;border:1px solid ${B2};border-radius:12px;color:#fff;font-family:'Outfit',sans-serif;padding:12px 16px;outline:none;width:100%}
  .inp:focus{border-color:rgba(201,168,76,0.5)}
  .inp::placeholder{color:${MUTED}}
  .nav{background:rgba(6,6,6,0.94);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border-bottom:1px solid ${B};position:sticky;top:0;z-index:100}
  .bdg{font-size:10px;font-weight:700;padding:3px 8px;border-radius:6px;letter-spacing:1px}
  @keyframes fi{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  @keyframes pg{0%,100%{box-shadow:0 0 0 0 rgba(201,168,76,0.4)}50%{box-shadow:0 0 0 8px rgba(201,168,76,0)}}
  .fi{animation:fi 0.45s ease forwards}
  .pg{animation:pg 2s infinite}
  @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
  .hero-glow{position:absolute;top:0;left:50%;transform:translateX(-50%);width:600px;height:400px;background:radial-gradient(ellipse,rgba(201,168,76,0.08) 0%,transparent 70%);pointer-events:none}
  .stat-card{background:#0a0a0a;border:1px solid ${B};border-radius:14px;padding:20px;flex:1}
  input[type=range]{accent-color:${G}}
  select.inp{-webkit-appearance:none}
`

function Navbar({ page, setPage, cart, setCart }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchVal, setSearchVal] = useState("")
  const total = cart.reduce((a, i) => a + i.qty, 0)
  return (
    <nav className="nav">
      <div style={{ display:"flex", alignItems:"center", gap:16, maxWidth:1280, margin:"0 auto", padding:"14px 20px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", flexShrink:0 }} onClick={() => setPage("home")}>
          <div style={{ width:36, height:36, borderRadius:10, background:`linear-gradient(135deg,${G},${G2})`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:16, color:"#000", fontFamily:"'Syne',sans-serif" }}>V</div>
          <div>
            <div className="sy" style={{ fontSize:16, fontWeight:700, lineHeight:1, color:"#fff" }}>V HUB</div>
            <div style={{ fontSize:10, color:G, fontWeight:600, letterSpacing:2 }}>MOBILES</div>
          </div>
        </div>
        <div style={{ flex:1, position:"relative", maxWidth:480, margin:"0 auto" }}>
          <Search size={16} style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", color:MUTED }} />
          <input className="inp" placeholder="Search phones, brands, accessories…" value={searchVal} onChange={e=>setSearchVal(e.target.value)} style={{ paddingLeft:42, paddingTop:10, paddingBottom:10, fontSize:14 }} />
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
          {[["Shop","shop"],["Sell Phone","sell"],["Tracking","tracking"],["Admin","admin"]].map(([l,p]) => (
            <button key={p} onClick={() => setPage(p)} style={{ background:"none", border:"none", color: page===p ? G : MID, cursor:"pointer", fontSize:14, fontWeight:500, fontFamily:"'Outfit',sans-serif", padding:"8px 12px", borderRadius:8, transition:"color 0.2s", display:"none", whiteSpace:"nowrap" }} className="desk-nav">{l}</button>
          ))}
          <button onClick={() => setPage("account")} style={{ background:"none", border:`1px solid ${B2}`, borderRadius:10, padding:8, cursor:"pointer", color:MID, display:"flex", alignItems:"center" }}><User size={18} /></button>
          <button onClick={() => setPage("cart")} style={{ background:`linear-gradient(135deg,${G},${G2})`, border:"none", borderRadius:10, padding:8, cursor:"pointer", color:"#000", display:"flex", alignItems:"center", position:"relative" }}>
            <ShoppingCart size={18} />
            {total > 0 && <span style={{ position:"absolute", top:-6, right:-6, background:"#ef4444", color:"#fff", borderRadius:"50%", width:18, height:18, fontSize:11, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center" }}>{total}</span>}
          </button>
        </div>
      </div>
      <div style={{ borderTop:`1px solid ${B}`, maxWidth:1280, margin:"0 auto", padding:"0 20px" }}>
        <div style={{ display:"flex", gap:4, overflowX:"auto", padding:"8px 0" }}>
          {[["🏠 Home","home"],["📱 Phones","shop"],["🔌 Accessories","accessories"],["💱 Sell Phone","sell"],["📦 Track Order","tracking"],["⚙️ Admin","admin"]].map(([l,p]) => (
            <button key={p} onClick={() => setPage(p)} style={{ background: page===p ? "rgba(201,168,76,0.12)" : "none", border: page===p ? `1px solid rgba(201,168,76,0.3)` : `1px solid transparent`, color: page===p ? G : MID, cursor:"pointer", fontSize:13, fontWeight:500, fontFamily:"'Outfit',sans-serif", padding:"6px 14px", borderRadius:20, whiteSpace:"nowrap", transition:"all 0.2s" }}>{l}</button>
          ))}
        </div>
      </div>
    </nav>
  )
}

function PCard({ p, setPage, setSelectedProduct, cart, setCart }) {
  const [wished, setWished] = useState(false)
  const inCart = cart.find(c => c.id === p.id)
  const badgeColors = { "HOT": { color:"#ef4444", bg:"rgba(239,68,68,0.12)", border:"rgba(239,68,68,0.3)" }, "BEST DEAL": { color:G, bg:"rgba(201,168,76,0.12)", border:"rgba(201,168,76,0.3)" }, "POPULAR": { color:"#60a5fa", bg:"rgba(59,130,246,0.12)", border:"rgba(59,130,246,0.3)" }, "NEW IN": { color:"#4ade80", bg:"rgba(34,197,94,0.12)", border:"rgba(34,197,94,0.3)" }, "BUDGET PICK": { color:"#fb923c", bg:"rgba(251,146,60,0.12)", border:"rgba(251,146,60,0.3)" }, "RARE": { color:"#c084fc", bg:"rgba(192,132,252,0.12)", border:"rgba(192,132,252,0.3)" } }
  const bc = p.badge ? badgeColors[p.badge] : null
  return (
    <div className="card ch" style={{ padding:0, overflow:"hidden" }} onClick={() => { setSelectedProduct(p); setPage("product") }}>
      <div style={{ position:"relative" }}>
        <div style={{ fontSize:80, display:"flex", alignItems:"center", justifyContent:"center", height:160, background:"#080808" }}>{p.emoji}</div>
        {p.badge && <span className="bdg" style={{ position:"absolute", top:10, left:10, color:bc.color, background:bc.bg, border:`1px solid ${bc.border}` }}>{p.badge}</span>}
        <button onClick={e=>{e.stopPropagation();setWished(!wished)}} style={{ position:"absolute", top:10, right:10, background:"rgba(0,0,0,0.5)", border:"none", borderRadius:8, padding:6, cursor:"pointer", color: wished ? "#ef4444" : MID }}>
          <Heart size={14} fill={wished ? "#ef4444" : "none"} />
        </button>
        <span style={{ position:"absolute", bottom:10, right:10, fontSize:11, color:p.stock <= 3 ? "#ef4444" : "#4ade80", background:"rgba(0,0,0,0.7)", padding:"3px 8px", borderRadius:6 }}>{p.stock <= 3 ? `Only ${p.stock} left!` : "In Stock"}</span>
      </div>
      <div style={{ padding:16 }}>
        <div style={{ fontSize:11, color:MID, fontWeight:500, marginBottom:4, letterSpacing:1 }}>{p.brand.toUpperCase()}</div>
        <div style={{ fontSize:15, fontWeight:600, marginBottom:4, lineHeight:1.3 }}>{p.name}</div>
        <div style={{ display:"flex", gap:6, marginBottom:10 }}>
          <span style={{ fontSize:11, color:MID, background:"#0a0a0a", padding:"3px 8px", borderRadius:6, border:`1px solid ${B}` }}>{p.condition}</span>
          <span style={{ fontSize:11, color:MID, background:"#0a0a0a", padding:"3px 8px", borderRadius:6, border:`1px solid ${B}` }}>{p.storage}</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:4, marginBottom:12 }}>
          <Star size={13} fill={G} color={G} />
          <span style={{ fontSize:13, fontWeight:600, color:G }}>{p.rating}</span>
          <span style={{ fontSize:12, color:MUTED }}>({p.reviews})</span>
          <span style={{ marginLeft:"auto", fontSize:11, color:"#4ade80", background:"rgba(34,197,94,0.1)", padding:"2px 8px", borderRadius:6 }}>🛡 {p.warranty}</span>
        </div>
        <div style={{ display:"flex", alignItems:"baseline", gap:8, marginBottom:14 }}>
          <span className="sy" style={{ fontSize:22, fontWeight:700, color:G }}>{fmt(p.price)}</span>
          <span style={{ fontSize:13, color:MUTED, textDecoration:"line-through" }}>{fmt(p.orig)}</span>
          <span style={{ fontSize:12, color:"#4ade80", fontWeight:600 }}>{disc(p.price,p.orig)}% off</span>
        </div>
        <button className="bg" onClick={e=>{e.stopPropagation(); inCart ? setPage("cart") : setCart([...cart, {...p, qty:1}])}} style={{ width:"100%", padding:"11px 0", fontSize:14 }}>
          {inCart ? "View Cart →" : "Add to Cart"}
        </button>
      </div>
    </div>
  )
}

function HomePage({ setPage, setSelectedProduct, cart, setCart }) {
  const [countdown, setCountdown] = useState({ h:5, m:23, s:47 })
  useEffect(() => {
    const t = setInterval(() => {
      setCountdown(c => {
        let {h,m,s} = c
        s--; if(s<0){s=59;m--;} if(m<0){m=59;h--;} if(h<0){h=0;m=0;s=0}
        return {h,m,s}
      })
    }, 1000)
    return () => clearInterval(t)
  }, [])
  const pad = n => String(n).padStart(2, "0")
  const brands = ["Apple","Samsung","OnePlus","Google","Xiaomi","Realme","vivo","OPPO"]

  return (
    <div className="fi">
      <div style={{ background:"linear-gradient(180deg,#0a0a0a 0%,#060606 100%)", position:"relative", overflow:"hidden", padding:"70px 20px 80px" }}>
        <div className="hero-glow" />
        <div style={{ maxWidth:1280, margin:"0 auto", position:"relative", zIndex:1 }}>
          <div style={{ maxWidth:640 }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(201,168,76,0.1)", border:"1px solid rgba(201,168,76,0.3)", borderRadius:20, padding:"6px 16px", marginBottom:24 }}>
              <span style={{ width:6, height:6, borderRadius:"50%", background:G }}></span>
              <span style={{ fontSize:12, color:G, fontWeight:600, letterSpacing:2 }}>VIJAYAWADA'S #1 CERTIFIED MOBILE STORE</span>
            </div>
            <h1 className="sy" style={{ fontSize:56, fontWeight:800, lineHeight:1.1, marginBottom:20 }}>
              Premium Phones<br /><span className="gt">Honest Prices.</span>
            </h1>
            <p style={{ fontSize:17, color:MID, lineHeight:1.7, marginBottom:32, maxWidth:480 }}>Certified pre-owned smartphones with warranty. Trade in your old device, walk out with a upgrade — trusted by 5,000+ customers in Vijayawada.</p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <button className="bg" onClick={() => setPage("shop")} style={{ padding:"15px 32px", fontSize:16, borderRadius:14, display:"flex", alignItems:"center", gap:8 }}>
                Shop All Phones <ArrowRight size={18} />
              </button>
              <button className="bo" onClick={() => setPage("sell")} style={{ padding:"15px 28px", fontSize:16, borderRadius:14, display:"flex", alignItems:"center", gap:8 }}>
                💱 Sell Your Phone
              </button>
            </div>
          </div>
          <div style={{ display:"flex", gap:24, marginTop:56, flexWrap:"wrap" }}>
            {[["5,000+","Happy Customers"],["500+","Phones In Stock"],["6 Month","Warranty"],["4.9★","Google Rating"]].map(([n,l]) => (
              <div key={l} style={{ borderRight:`1px solid ${B}`, paddingRight:24, lastChild:{borderRight:"none"} }}>
                <div className="sy" style={{ fontSize:26, fontWeight:700, color:G }}>{n}</div>
                <div style={{ fontSize:13, color:MID }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background:"#080808", borderTop:`1px solid ${B}`, borderBottom:`1px solid ${B}`, padding:"14px 20px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", display:"flex", gap:8, overflowX:"auto" }}>
          {[["🚚","Free Delivery above ₹30K"],["🛡","6-Month Warranty"],["🔄","7-Day Return"],["✅","100% Certified"],["💳","No-cost EMI"],["📞","24/7 Support"]].map(([ic,t]) => (
            <div key={t} style={{ display:"flex", alignItems:"center", gap:8, whiteSpace:"nowrap", padding:"8px 16px", background:`${CARD}`, border:`1px solid ${B}`, borderRadius:10, flex:"0 0 auto" }}>
              <span style={{ fontSize:16 }}>{ic}</span>
              <span style={{ fontSize:13, color:MID }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:1280, margin:"0 auto", padding:"48px 20px 0" }}>
        <div style={{ background:"linear-gradient(135deg,#0d0b06,#1a1408)", border:`1px solid rgba(201,168,76,0.2)`, borderRadius:20, padding:"28px 32px", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:20 }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
              <Zap size={18} color="#ef4444" fill="#ef4444" />
              <span style={{ fontSize:13, fontWeight:700, color:"#ef4444", letterSpacing:2 }}>FLASH SALE</span>
            </div>
            <h2 className="sy" style={{ fontSize:28, fontWeight:700 }}>Up to <span className="gt">55% OFF</span> Today Only</h2>
            <p style={{ fontSize:14, color:MID, marginTop:4 }}>Limited stock — grab before it's gone!</p>
          </div>
          <div style={{ display:"flex", gap:12, alignItems:"center" }}>
            {[["HRS",pad(countdown.h)],["MIN",pad(countdown.m)],["SEC",pad(countdown.s)]].map(([l,v],i) => (
              <div key={l} style={{ textAlign:"center" }}>
                {i > 0 && <span style={{ fontSize:24, color:G, marginRight:12, verticalAlign:"middle" }}>:</span>}
                <div style={{ display:"inline-block", background:"#0a0a0a", border:`1px solid ${B2}`, borderRadius:10, padding:"10px 16px", minWidth:64, textAlign:"center" }}>
                  <div className="sy" style={{ fontSize:28, fontWeight:700, color:G, lineHeight:1 }}>{v}</div>
                  <div style={{ fontSize:10, color:MUTED, letterSpacing:2, marginTop:3 }}>{l}</div>
                </div>
              </div>
            ))}
          </div>
          <button className="bg" onClick={() => setPage("shop")} style={{ padding:"14px 28px", fontSize:15, borderRadius:14, whiteSpace:"nowrap" }}>Shop Flash Deals →</button>
        </div>
      </div>

      <div style={{ maxWidth:1280, margin:"0 auto", padding:"56px 20px 0" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28 }}>
          <h2 className="sy" style={{ fontSize:28, fontWeight:700 }}>Featured <span className="gt">Phones</span></h2>
          <button className="bo" onClick={() => setPage("shop")} style={{ padding:"8px 20px", fontSize:13 }}>View All →</button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:20 }}>
          {products.slice(0,4).map(p => <PCard key={p.id} p={p} setPage={setPage} setSelectedProduct={setSelectedProduct} cart={cart} setCart={setCart} />)}
        </div>
      </div>

      <div style={{ maxWidth:1280, margin:"0 auto", padding:"48px 20px 0" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:16 }}>
          {[{ emoji:"📱", label:"Smartphones", count:"200+ phones" },{ emoji:"🎧", label:"Earphones", count:"50+ models" },{ emoji:"⌚", label:"Smartwatches", count:"30+ models" },{ emoji:"🔋", label:"Power Banks", count:"40+ items" },{ emoji:"🔌", label:"Chargers", count:"60+ items" },{ emoji:"📷", label:"Camera Phones", count:"80+ phones" }].map(c => (
            <div key={c.label} className="card ch" style={{ padding:"24px 20px", textAlign:"center", cursor:"pointer" }} onClick={() => setPage("shop")}>
              <div style={{ fontSize:40, marginBottom:12 }}>{c.emoji}</div>
              <div style={{ fontWeight:600, fontSize:15, marginBottom:4 }}>{c.label}</div>
              <div style={{ fontSize:12, color:MID }}>{c.count}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:1280, margin:"0 auto", padding:"48px 20px 0" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28 }}>
          <h2 className="sy" style={{ fontSize:28, fontWeight:700 }}>More <span className="gt">Best Deals</span></h2>
          <button className="bo" onClick={() => setPage("shop")} style={{ padding:"8px 20px", fontSize:13 }}>View All →</button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:20 }}>
          {products.slice(4,8).map(p => <PCard key={p.id} p={p} setPage={setPage} setSelectedProduct={setSelectedProduct} cart={cart} setCart={setCart} />)}
        </div>
      </div>

      <div style={{ maxWidth:1280, margin:"0 auto", padding:"48px 20px" }}>
        <div style={{ background:"linear-gradient(135deg,#0d1117,#090d0f)", border:`1px solid rgba(96,165,250,0.2)`, borderRadius:20, padding:"40px 36px", display:"flex", gap:32, alignItems:"center", flexWrap:"wrap" }}>
          <div style={{ fontSize:72 }}>💱</div>
          <div style={{ flex:1 }}>
            <h2 className="sy" style={{ fontSize:30, fontWeight:700, marginBottom:8 }}>Exchange Your Old Phone</h2>
            <p style={{ fontSize:15, color:MID, lineHeight:1.7, maxWidth:500 }}>Get the best exchange value for your current device. Instant quote, zero hassle. Trade in at our store and upgrade to your dream phone today.</p>
            <div style={{ display:"flex", gap:12, marginTop:20, flexWrap:"wrap" }}>
              <button className="bg" onClick={() => setPage("sell")} style={{ padding:"13px 28px", fontSize:15, borderRadius:14 }}>Get Instant Quote</button>
              <button className="bo" onClick={() => setPage("sell")} style={{ padding:"13px 24px", fontSize:15, borderRadius:14 }}>How It Works →</button>
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {[["Step 1","Share device details"],["Step 2","Get instant quote"],["Step 3","Visit & exchange"],["Step 4","Upgrade your phone!"]].map(([s,l]) => (
              <div key={s} style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:26, height:26, borderRadius:8, background:`linear-gradient(135deg,${G},${G2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"#000", flexShrink:0 }}>{s.split(" ")[1]}</div>
                <span style={{ fontSize:14, color:MID }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background:"#080808", borderTop:`1px solid ${B}`, padding:"48px 20px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <h2 className="sy" style={{ fontSize:24, fontWeight:700, marginBottom:24, textAlign:"center" }}>Shop by Brand</h2>
          <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            {brands.map(b => (
              <button key={b} className="bo ch" onClick={() => setPage("shop")} style={{ padding:"12px 24px", fontSize:14, borderRadius:12, fontWeight:500, display:"flex", alignItems:"center", gap:8 }}>
                {b === "Apple" && "🍎"}{b === "Samsung" && "⚡"}{b === "OnePlus" && "🔴"}{b === "Google" && "🔵"}{b}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background:CARD, borderTop:`1px solid ${B}`, padding:"48px 20px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <h2 className="sy" style={{ fontSize:24, fontWeight:700, textAlign:"center", marginBottom:8 }}>What Our Customers Say</h2>
          <p style={{ textAlign:"center", color:MID, marginBottom:32, fontSize:14 }}>5,000+ happy customers in Vijayawada</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:20 }}>
            {[{ name:"Rahul Kumar", loc:"Benz Circle, Vijayawada", rating:5, text:"Got iPhone 14 Pro in excellent condition! Battery health was exactly as mentioned. Great warranty support too.", product:"iPhone 14 Pro" },{ name:"Priya Sharma", loc:"MG Road, Vijayawada", rating:5, text:"Sold my old Samsung and got amazing exchange value. Process was super quick. Highly recommend V Hub!", product:"Samsung S24 Ultra" },{ name:"Arun Reddy", loc:"Governorpet, Vijayawada", rating:5, text:"Bought OnePlus 12 at almost 30% off retail price. Condition is as advertised. Fast delivery too!", product:"OnePlus 12" }].map(r => (
              <div key={r.name} className="card" style={{ padding:24 }}>
                <div style={{ display:"flex", gap:2, marginBottom:12 }}>
                  {[...Array(r.rating)].map((_,i) => <Star key={i} size={14} fill={G} color={G} />)}
                </div>
                <p style={{ fontSize:14, color:"#ccc", lineHeight:1.7, marginBottom:16 }}>"{r.text}"</p>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
                  <div>
                    <div style={{ fontWeight:600, fontSize:15 }}>{r.name}</div>
                    <div style={{ fontSize:12, color:MUTED }}>{r.loc}</div>
                  </div>
                  <span style={{ fontSize:11, color:G, background:"rgba(201,168,76,0.1)", padding:"4px 10px", borderRadius:8, border:`1px solid rgba(201,168,76,0.2)` }}>Bought: {r.product}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer style={{ background:"#050505", borderTop:`1px solid ${B}`, padding:"48px 20px 24px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:40, marginBottom:40 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16 }}>
                <div style={{ width:36, height:36, borderRadius:10, background:`linear-gradient(135deg,${G},${G2})`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:16, color:"#000" }}>V</div>
                <div>
                  <div className="sy" style={{ fontSize:16, fontWeight:700 }}>V HUB MOBILES</div>
                  <div style={{ fontSize:10, color:G, letterSpacing:2 }}>VIJAYAWADA</div>
                </div>
              </div>
              <p style={{ fontSize:13, color:MUTED, lineHeight:1.7 }}>Vijayawada's most trusted destination for certified pre-owned smartphones since 2019.</p>
              <div style={{ marginTop:16, display:"flex", gap:8 }}>
                {["📘","📸","🐦","▶️"].map((ic,i) => <div key={i} style={{ width:34, height:34, background:CARD, border:`1px solid ${B}`, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:16 }}>{ic}</div>)}
              </div>
            </div>
            {[{ title:"Quick Links", links:["Home","Shop","Sell Phone","Track Order","About Us"] },{ title:"Support", links:["FAQ","Contact Us","Warranty Policy","Return Policy","Payment Help"] },{ title:"Contact", links:["📍 MG Road, Vijayawada","📞 +91 99999 00000","✉️ hello@vhubmobiles.in","🕐 Mon-Sat: 10AM-8PM","🌐 vhubmobiles.in"] }].map(s => (
              <div key={s.title}>
                <h4 style={{ fontSize:14, fontWeight:700, color:"#fff", marginBottom:16, letterSpacing:1 }}>{s.title.toUpperCase()}</h4>
                {s.links.map(l => <div key={l} style={{ fontSize:13, color:MUTED, marginBottom:10, cursor:"pointer" }}>{l}</div>)}
              </div>
            ))}
          </div>
          <div style={{ borderTop:`1px solid ${B}`, paddingTop:20, display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
            <span style={{ fontSize:12, color:MUTED }}>© 2024 V Hub Mobiles, Vijayawada. All rights reserved.</span>
            <span style={{ fontSize:12, color:MUTED }}>GST: 37XXXXX1234X1ZX</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ShopPage({ setPage, setSelectedProduct, cart, setCart }) {
  const [search, setSearch] = useState("")
  const [brand, setBrand] = useState("All")
  const [condition, setCondition] = useState("All")
  const [sort, setSort] = useState("popular")
  const [maxPrice, setMaxPrice] = useState(100000)
  const brands = ["All","Apple","Samsung","OnePlus","Google","Xiaomi"]
  const conditions = ["All","Like New","Good","Fair"]
  let filtered = products.filter(p =>
    (brand === "All" || p.brand === brand) &&
    (condition === "All" || p.condition === condition) &&
    (p.price <= maxPrice) &&
    (search === "" || p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()))
  )
  if (sort === "price-asc") filtered = [...filtered].sort((a,b) => a.price - b.price)
  if (sort === "price-desc") filtered = [...filtered].sort((a,b) => b.price - a.price)
  if (sort === "rating") filtered = [...filtered].sort((a,b) => b.rating - a.rating)

  return (
    <div className="fi" style={{ maxWidth:1280, margin:"0 auto", padding:"32px 20px" }}>
      <div style={{ marginBottom:28 }}>
        <h1 className="sy" style={{ fontSize:32, fontWeight:700, marginBottom:4 }}>Shop <span className="gt">All Phones</span></h1>
        <p style={{ fontSize:14, color:MID }}>{filtered.length} phones available</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"240px 1fr", gap:28 }}>
        <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
          <div className="card" style={{ padding:20 }}>
            <h3 style={{ fontSize:15, fontWeight:700, marginBottom:14, color:"#fff" }}>Search</h3>
            <div style={{ position:"relative" }}>
              <Search size={14} style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:MUTED }} />
              <input className="inp" placeholder="Search…" value={search} onChange={e=>setSearch(e.target.value)} style={{ paddingLeft:36, fontSize:14, padding:"10px 10px 10px 36px" }} />
            </div>
          </div>
          <div className="card" style={{ padding:20 }}>
            <h3 style={{ fontSize:15, fontWeight:700, marginBottom:14 }}>Brand</h3>
            {brands.map(b => (
              <div key={b} onClick={() => setBrand(b)} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 10px", borderRadius:10, cursor:"pointer", background: brand===b ? "rgba(201,168,76,0.1)" : "transparent", marginBottom:4 }}>
                <div style={{ width:16, height:16, borderRadius:4, border:`2px solid ${brand===b ? G : B2}`, background: brand===b ? G : "transparent", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  {brand===b && <Check size={10} color="#000" strokeWidth={3} />}
                </div>
                <span style={{ fontSize:14, color: brand===b ? G : MID }}>{b}</span>
              </div>
            ))}
          </div>
          <div className="card" style={{ padding:20 }}>
            <h3 style={{ fontSize:15, fontWeight:700, marginBottom:14 }}>Condition</h3>
            {conditions.map(c => (
              <div key={c} onClick={() => setCondition(c)} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 10px", borderRadius:10, cursor:"pointer", background: condition===c ? "rgba(201,168,76,0.1)" : "transparent", marginBottom:4 }}>
                <div style={{ width:16, height:16, borderRadius:4, border:`2px solid ${condition===c ? G : B2}`, background: condition===c ? G : "transparent", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  {condition===c && <Check size={10} color="#000" strokeWidth={3} />}
                </div>
                <span style={{ fontSize:14, color: condition===c ? G : MID }}>{c}</span>
              </div>
            ))}
          </div>
          <div className="card" style={{ padding:20 }}>
            <h3 style={{ fontSize:15, fontWeight:700, marginBottom:4 }}>Max Price</h3>
            <div style={{ color:G, fontWeight:700, fontSize:18, marginBottom:12 }}>{fmt(maxPrice)}</div>
            <input type="range" min="20000" max="100000" step="5000" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))} style={{ width:"100%" }} />
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:MUTED, marginTop:6 }}><span>₹20K</span><span>₹1L</span></div>
          </div>
        </div>
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <span style={{ fontSize:14, color:MID }}>{filtered.length} results</span>
            <select className="inp" value={sort} onChange={e=>setSort(e.target.value)} style={{ width:"auto", padding:"8px 14px", fontSize:14 }}>
              <option value="popular">Sort: Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
          {filtered.length === 0 ? (
            <div style={{ textAlign:"center", padding:"80px 0", color:MID }}>
              <Smartphone size={48} style={{ marginBottom:16, opacity:0.3 }} />
              <p style={{ fontSize:16 }}>No phones found matching your filters.</p>
              <button className="bo" onClick={() => { setBrand("All"); setCondition("All"); setSearch(""); setMaxPrice(100000) }} style={{ marginTop:16, padding:"10px 24px" }}>Clear Filters</button>
            </div>
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:18 }}>
              {filtered.map(p => <PCard key={p.id} p={p} setPage={setPage} setSelectedProduct={setSelectedProduct} cart={cart} setCart={setCart} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ProductPage({ product, setPage, cart, setCart }) {
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState("specs")
  const inCart = cart.find(c => c.id === product.id)
  if (!product) return null
  const specs = [["Brand", product.brand],["Model", product.name],["Storage", product.storage],["Color", product.color],["Condition", product.condition],["Warranty", product.warranty],["Stock Status", `${product.stock} units available`],["Rating", `${product.rating} ★ (${product.reviews} reviews)`]]
  return (
    <div className="fi" style={{ maxWidth:1280, margin:"0 auto", padding:"32px 20px" }}>
      <button onClick={() => setPage("shop")} style={{ background:"none", border:"none", color:MID, cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontSize:14, marginBottom:24, fontFamily:"'Outfit',sans-serif" }}>
        <ChevronLeft size={16} /> Back to Shop
      </button>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48 }}>
        <div>
          <div className="card" style={{ padding:40, textAlign:"center", marginBottom:16 }}>
            <div style={{ fontSize:140 }}>{product.emoji}</div>
            <div style={{ display:"flex", gap:8, justifyContent:"center", marginTop:20 }}>
              {["📱","📲","📱"].map((e,i) => (
                <div key={i} style={{ width:64, height:64, background:"#0a0a0a", border:`2px solid ${i===0?G:B}`, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, cursor:"pointer" }}>{e}</div>
              ))}
            </div>
          </div>
          <div className="card" style={{ padding:20 }}>
            <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:12 }}>
              <Shield size={16} color="#4ade80" />
              <span style={{ fontSize:14, fontWeight:600, color:"#4ade80" }}>V Hub Certified Quality Check</span>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              {["Screen tested","Battery verified","Camera working","Sensors checked","IMEI clean","No water damage"].map(c => (
                <div key={c} style={{ display:"flex", alignItems:"center", gap:6, fontSize:13, color:MID }}>
                  <Check size={12} color="#4ade80" /> {c}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div style={{ fontSize:11, color:MID, letterSpacing:2, fontWeight:600, marginBottom:8 }}>{product.brand.toUpperCase()}</div>
          <h1 className="sy" style={{ fontSize:36, fontWeight:700, marginBottom:8, lineHeight:1.2 }}>{product.name}</h1>
          <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap" }}>
            <span style={{ fontSize:12, background:"#0a0a0a", border:`1px solid ${B}`, padding:"4px 12px", borderRadius:8, color:MID }}>{product.condition}</span>
            <span style={{ fontSize:12, background:"#0a0a0a", border:`1px solid ${B}`, padding:"4px 12px", borderRadius:8, color:MID }}>{product.storage}</span>
            <span style={{ fontSize:12, background:"rgba(34,197,94,0.1)", border:"1px solid rgba(34,197,94,0.3)", padding:"4px 12px", borderRadius:8, color:"#4ade80" }}>🛡 {product.warranty} Warranty</span>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:24 }}>
            <div style={{ display:"flex", gap:2 }}>{[...Array(5)].map((_,i) => <Star key={i} size={15} fill={i < Math.floor(product.rating) ? G : B2} color={i < Math.floor(product.rating) ? G : B2} />)}</div>
            <span style={{ fontWeight:600, color:G }}>{product.rating}</span>
            <span style={{ color:MUTED, fontSize:13 }}>({product.reviews} reviews)</span>
          </div>
          <div style={{ display:"flex", alignItems:"baseline", gap:12, marginBottom:24 }}>
            <span className="sy" style={{ fontSize:42, fontWeight:800, color:G }}>{fmt(product.price)}</span>
            <span style={{ fontSize:16, color:MUTED, textDecoration:"line-through" }}>{fmt(product.orig)}</span>
            <span style={{ fontSize:14, color:"#4ade80", fontWeight:700, background:"rgba(34,197,94,0.1)", padding:"4px 10px", borderRadius:8 }}>{disc(product.price,product.orig)}% OFF</span>
          </div>
          <div style={{ background:"#0a0a0a", border:`1px solid ${B}`, borderRadius:12, padding:"16px 20px", marginBottom:24 }}>
            <div style={{ fontSize:13, fontWeight:600, marginBottom:8, color:"#fff" }}>Available Offers</div>
            {[`Bank Offer: Extra ₹2,000 off on HDFC Cards`,`Exchange Offer: Up to ₹15,000 off on exchange`,`No-cost EMI available from ₹${Math.round(product.price/12).toLocaleString("en-IN")}/mo`].map((o,i) => (
              <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:8, marginBottom:6 }}>
                <Tag size={12} color={G} style={{ marginTop:2, flexShrink:0 }} />
                <span style={{ fontSize:13, color:"#ccc" }}>{o}</span>
              </div>
            ))}
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
            <span style={{ fontSize:14, color:MID }}>Qty:</span>
            <div style={{ display:"flex", alignItems:"center", gap:0, background:"#0a0a0a", border:`1px solid ${B2}`, borderRadius:10, overflow:"hidden" }}>
              <button onClick={() => setQty(Math.max(1,qty-1))} style={{ background:"none", border:"none", color:"#fff", cursor:"pointer", padding:"8px 14px", fontSize:18 }}>−</button>
              <span style={{ padding:"8px 16px", fontWeight:600, borderLeft:`1px solid ${B2}`, borderRight:`1px solid ${B2}` }}>{qty}</span>
              <button onClick={() => setQty(Math.min(product.stock,qty+1))} style={{ background:"none", border:"none", color:"#fff", cursor:"pointer", padding:"8px 14px", fontSize:18 }}>+</button>
            </div>
            <span style={{ fontSize:13, color: product.stock <= 3 ? "#ef4444" : MID }}>{product.stock <= 3 ? `⚠️ Only ${product.stock} left` : `${product.stock} in stock`}</span>
          </div>
          <div style={{ display:"flex", gap:12, marginBottom:28 }}>
            <button className="bg" onClick={() => { if(!inCart) setCart([...cart,{...product,qty}]); setPage("cart") }} style={{ flex:2, padding:"16px 0", fontSize:16, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
              {inCart ? <><Check size={18} /> In Cart</> : <><ShoppingCart size={18} /> Add to Cart</>}
            </button>
            <button className="bo" onClick={() => { if(!inCart) setCart([...cart,{...product,qty}]); setPage("checkout") }} style={{ flex:1, padding:"16px 0", fontSize:16, borderRadius:14 }}>Buy Now</button>
          </div>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            {[["🚚","Free Delivery","Orders above ₹30K"],["🔄","7-Day Return","Easy returns"],["🛡","Warranty","Quality certified"],["📞","Support","24/7 help"]].map(([ic,t,s]) => (
              <div key={t} style={{ display:"flex", alignItems:"center", gap:8, background:"#0a0a0a", border:`1px solid ${B}`, borderRadius:10, padding:"10px 14px", flex:"1 1 120px" }}>
                <span style={{ fontSize:20 }}>{ic}</span>
                <div><div style={{ fontSize:12, fontWeight:600 }}>{t}</div><div style={{ fontSize:11, color:MUTED }}>{s}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop:48 }}>
        <div style={{ display:"flex", gap:4, borderBottom:`1px solid ${B}`, marginBottom:28 }}>
          {["specs","description","reviews"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ background:"none", border:"none", borderBottom: tab===t ? `2px solid ${G}` : "2px solid transparent", color: tab===t ? G : MID, cursor:"pointer", fontSize:15, fontWeight:600, padding:"12px 20px", fontFamily:"'Outfit',sans-serif", textTransform:"capitalize", transition:"all 0.2s" }}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>
          ))}
        </div>
        {tab === "specs" && (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:12 }}>
            {specs.map(([k,v]) => (
              <div key={k} style={{ display:"flex", justifyContent:"space-between", background:"#0a0a0a", border:`1px solid ${B}`, borderRadius:10, padding:"14px 18px" }}>
                <span style={{ color:MID, fontSize:14 }}>{k}</span>
                <span style={{ fontWeight:500, fontSize:14, color:"#fff" }}>{v}</span>
              </div>
            ))}
          </div>
        )}
        {tab === "description" && (
          <div className="card" style={{ padding:28 }}>
            <p style={{ fontSize:15, color:"#ccc", lineHeight:1.8 }}>{product.desc}</p>
          </div>
        )}
        {tab === "reviews" && (
          <div style={{ display:"grid", gap:16 }}>
            {[{ name:"Suresh P.", rating:5, text:"Exactly as described. Very happy with the purchase!", date:"2 days ago" },{ name:"Meena K.", rating:4, text:"Good condition phone, minor marks but screen is perfect. Fast delivery!", date:"1 week ago" }].map(r => (
              <div key={r.name} className="card" style={{ padding:20 }}>
                <div style={{ display:"flex", gap:4, marginBottom:8 }}>{[...Array(r.rating)].map((_,i) => <Star key={i} size={14} fill={G} color={G} />)}</div>
                <p style={{ fontSize:14, color:"#ccc", marginBottom:12 }}>{r.text}</p>
                <div style={{ display:"flex", justifyContent:"space-between" }}>
                  <span style={{ fontWeight:600, fontSize:14 }}>{r.name}</span>
                  <span style={{ fontSize:12, color:MUTED }}>{r.date}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ marginTop:48 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
          <h2 className="sy" style={{ fontSize:24, fontWeight:700 }}>Related Phones</h2>
          <button className="bo" onClick={() => setPage("shop")} style={{ padding:"8px 18px", fontSize:13 }}>View All →</button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:18 }}>
          {products.filter(p => p.id !== product.id && p.brand === product.brand).slice(0,4).concat(products.filter(p => p.id !== product.id && p.brand !== product.brand).slice(0,2)).slice(0,4).map(p => <PCard key={p.id} p={p} setPage={setPage} setSelectedProduct={() => {}} cart={cart} setCart={setCart} />)}
        </div>
      </div>
    </div>
  )
}

function CartPage({ cart, setCart, setPage }) {
  const [coupon, setCoupon] = useState("")
  const [couponApplied, setCouponApplied] = useState(null)
  const coupons = { "VHUB100": 100, "FIRST500": 500, "FLAT1000": 1000 }
  const subtotal = cart.reduce((a,i) => a + i.price * i.qty, 0)
  const delivery = subtotal >= 30000 ? 0 : 199
  const discount = couponApplied ? coupons[couponApplied] : 0
  const gst = Math.round((subtotal - discount) * 0.18)
  const total = subtotal - discount + delivery
  return (
    <div className="fi" style={{ maxWidth:1100, margin:"0 auto", padding:"32px 20px" }}>
      <h1 className="sy" style={{ fontSize:32, fontWeight:700, marginBottom:24 }}>Your Cart <span style={{ fontSize:16, color:MID, fontWeight:400 }}>({cart.length} items)</span></h1>
      {cart.length === 0 ? (
        <div style={{ textAlign:"center", padding:"80px 0" }}>
          <ShoppingCart size={64} style={{ color:MUTED, marginBottom:20 }} />
          <h2 className="sy" style={{ fontSize:24, fontWeight:700, marginBottom:8 }}>Your cart is empty</h2>
          <p style={{ color:MID, marginBottom:24 }}>Add some amazing phones to get started!</p>
          <button className="bg" onClick={() => setPage("shop")} style={{ padding:"14px 32px", fontSize:16, borderRadius:14 }}>Shop Now →</button>
        </div>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 380px", gap:28 }}>
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            {cart.map(item => (
              <div key={item.id} className="card" style={{ padding:20, display:"flex", gap:20, alignItems:"center" }}>
                <div style={{ fontSize:64, background:"#080808", borderRadius:12, padding:"12px 20px", flexShrink:0 }}>{item.emoji}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:11, color:MID, letterSpacing:1, fontWeight:600, marginBottom:4 }}>{item.brand.toUpperCase()}</div>
                  <div style={{ fontSize:16, fontWeight:600, marginBottom:4 }}>{item.name}</div>
                  <div style={{ display:"flex", gap:8, marginBottom:10 }}>
                    <span style={{ fontSize:12, color:MID, background:"#0a0a0a", padding:"2px 10px", borderRadius:6, border:`1px solid ${B}` }}>{item.condition}</span>
                    <span style={{ fontSize:12, color:MID, background:"#0a0a0a", padding:"2px 10px", borderRadius:6, border:`1px solid ${B}` }}>{item.storage}</span>
                  </div>
                  <div style={{ fontSize:20, fontWeight:700, color:G }}>{fmt(item.price)}</div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:12 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:0, background:"#0a0a0a", border:`1px solid ${B2}`, borderRadius:10, overflow:"hidden" }}>
                    <button onClick={() => { if(item.qty <= 1) setCart(cart.filter(c => c.id !== item.id)); else setCart(cart.map(c => c.id===item.id ? {...c,qty:c.qty-1} : c)) }} style={{ background:"none", border:"none", color:"#fff", cursor:"pointer", padding:"6px 12px", fontSize:16 }}>−</button>
                    <span style={{ padding:"6px 14px", fontWeight:600, borderLeft:`1px solid ${B2}`, borderRight:`1px solid ${B2}` }}>{item.qty}</span>
                    <button onClick={() => setCart(cart.map(c => c.id===item.id ? {...c,qty:c.qty+1} : c))} style={{ background:"none", border:"none", color:"#fff", cursor:"pointer", padding:"6px 12px", fontSize:16 }}>+</button>
                  </div>
                  <button onClick={() => setCart(cart.filter(c => c.id !== item.id))} style={{ background:"none", border:`1px solid rgba(239,68,68,0.3)`, borderRadius:8, padding:"6px 10px", cursor:"pointer", color:"#ef4444", display:"flex", alignItems:"center", gap:4, fontSize:12 }}>
                    <Trash2 size={12} /> Remove
                  </button>
                </div>
              </div>
            ))}
            <div className="card" style={{ padding:20 }}>
              <div style={{ fontSize:14, fontWeight:600, marginBottom:12 }}>Have a Coupon?</div>
              <div style={{ display:"flex", gap:10 }}>
                <input className="inp" placeholder="Enter coupon code (try VHUB100)" value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} style={{ flex:1 }} />
                <button className="bg" onClick={() => { if(coupons[coupon]) setCouponApplied(coupon); }} style={{ padding:"12px 20px", fontSize:14, borderRadius:10 }}>Apply</button>
              </div>
              {couponApplied && <div style={{ marginTop:10, fontSize:13, color:"#4ade80" }}>✓ Coupon {couponApplied} applied! You save {fmt(coupons[couponApplied])}</div>}
              <div style={{ marginTop:12, fontSize:12, color:MUTED }}>Try: VHUB100 • FIRST500 • FLAT1000</div>
            </div>
          </div>
          <div>
            <div className="card" style={{ padding:24, position:"sticky", top:90 }}>
              <h3 style={{ fontSize:18, fontWeight:700, marginBottom:20 }}>Order Summary</h3>
              {[["Subtotal", fmt(subtotal)],["Discount", couponApplied ? `-${fmt(discount)}` : "—"],["Delivery", delivery === 0 ? "FREE 🎉" : fmt(delivery)],["GST (18%)", fmt(gst)]].map(([k,v]) => (
                <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:14, fontSize:14 }}>
                  <span style={{ color:MID }}>{k}</span>
                  <span style={{ fontWeight:500, color: k==="Discount" && couponApplied ? "#4ade80" : "#fff" }}>{v}</span>
                </div>
              ))}
              <div style={{ borderTop:`1px solid ${B}`, paddingTop:16, marginTop:4, display:"flex", justifyContent:"space-between", marginBottom:20 }}>
                <span className="sy" style={{ fontSize:17, fontWeight:700 }}>Total</span>
                <span className="sy" style={{ fontSize:22, fontWeight:800, color:G }}>{fmt(total)}</span>
              </div>
              <button className="bg" onClick={() => setPage("checkout")} style={{ width:"100%", padding:"16px 0", fontSize:16, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                Proceed to Checkout <ArrowRight size={18} />
              </button>
              <div style={{ marginTop:16, display:"flex", gap:8, justifyContent:"center" }}>
                {["💳 UPI","🏦 Bank","💵 COD"].map(p => <span key={p} style={{ fontSize:11, color:MUTED, background:"#0a0a0a", border:`1px solid ${B}`, padding:"4px 10px", borderRadius:8 }}>{p}</span>)}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function CheckoutPage({ cart, setPage }) {
  const [payMethod, setPayMethod] = useState("upi")
  const [step, setStep] = useState(1)
  const total = cart.reduce((a,i) => a + i.price * i.qty, 0)
  if (step === 3) return (
    <div className="fi" style={{ maxWidth:600, margin:"80px auto", padding:"0 20px", textAlign:"center" }}>
      <div style={{ fontSize:80, marginBottom:20 }}>✅</div>
      <h1 className="sy" style={{ fontSize:36, fontWeight:800, marginBottom:8, color:G }}>Order Placed!</h1>
      <p style={{ fontSize:16, color:MID, marginBottom:24 }}>Your order <strong style={{ color:"#fff" }}>#VHM2024006</strong> has been placed successfully. You'll receive confirmation shortly on WhatsApp & Email.</p>
      <div className="card" style={{ padding:24, textAlign:"left", marginBottom:24 }}>
        {[["Order ID","#VHM2024006"],["Status","Payment Verification Pending"],["Estimated Delivery","2-3 Business Days"],["Items",`${cart.length} phone(s)`],["Total",`₹${total.toLocaleString("en-IN")}`]].map(([k,v]) => (
          <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:12, fontSize:14 }}>
            <span style={{ color:MID }}>{k}</span><span style={{ fontWeight:500 }}>{v}</span>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:12, justifyContent:"center" }}>
        <button className="bg" onClick={() => setPage("tracking")} style={{ padding:"14px 28px", fontSize:15, borderRadius:14 }}>Track Order</button>
        <button className="bo" onClick={() => setPage("home")} style={{ padding:"14px 24px", fontSize:15, borderRadius:14 }}>Continue Shopping</button>
      </div>
    </div>
  )
  return (
    <div className="fi" style={{ maxWidth:1000, margin:"0 auto", padding:"32px 20px" }}>
      <h1 className="sy" style={{ fontSize:32, fontWeight:700, marginBottom:24 }}>Checkout</h1>
      <div style={{ display:"flex", gap:8, marginBottom:32 }}>
        {[["1","Address"],["2","Payment"],["3","Confirm"]].map(([n,l]) => (
          <div key={n} style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:28, height:28, borderRadius:"50%", background: Number(n) <= step ? `linear-gradient(135deg,${G},${G2})` : B2, color: Number(n) <= step ? "#000" : MUTED, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700 }}>{n}</div>
            <span style={{ fontSize:14, color: Number(n) <= step ? "#fff" : MID }}>{l}</span>
            {n !== "3" && <ChevronRight size={14} color={MUTED} />}
          </div>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:28 }}>
        <div>
          {step === 1 && (
            <div className="card" style={{ padding:28 }}>
              <h3 style={{ fontSize:18, fontWeight:700, marginBottom:20 }}>Delivery Address</h3>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                {[["Full Name","Rahul Kumar"],["Phone","98765 43210"],["Address","Flat 4B, Krishna Towers"],["Area","Benz Circle"],["City","Vijayawada"],["Pincode","520010"]].map(([l,pl]) => (
                  <div key={l} style={{ gridColumn: l === "Address" ? "span 2" : "auto" }}>
                    <label style={{ fontSize:12, color:MID, display:"block", marginBottom:6 }}>{l}</label>
                    <input className="inp" defaultValue={pl} style={{ fontSize:14 }} />
                  </div>
                ))}
              </div>
              <button className="bg" onClick={() => setStep(2)} style={{ marginTop:20, padding:"13px 32px", fontSize:15, borderRadius:12 }}>Continue to Payment →</button>
            </div>
          )}
          {step === 2 && (
            <div className="card" style={{ padding:28 }}>
              <h3 style={{ fontSize:18, fontWeight:700, marginBottom:20 }}>Payment Method</h3>
              {[["upi","📱 UPI / QR Code"],["cod","💵 Cash on Delivery"],["bank","🏦 Bank Transfer"]].map(([v,l]) => (
                <div key={v} onClick={() => setPayMethod(v)} style={{ display:"flex", alignItems:"center", gap:12, padding:16, background: payMethod===v ? "rgba(201,168,76,0.08)" : "#0a0a0a", border:`1px solid ${payMethod===v ? "rgba(201,168,76,0.4)" : B}`, borderRadius:12, cursor:"pointer", marginBottom:10 }}>
                  <div style={{ width:20, height:20, borderRadius:"50%", border:`2px solid ${payMethod===v ? G : B2}`, background: payMethod===v ? G : "transparent", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    {payMethod===v && <div style={{ width:8, height:8, borderRadius:"50%", background:"#000" }} />}
                  </div>
                  <span style={{ fontSize:15, fontWeight:500 }}>{l}</span>
                </div>
              ))}
              {payMethod === "upi" && (
                <div style={{ background:"#0a0a0a", border:`1px solid ${B}`, borderRadius:12, padding:20, marginTop:10, textAlign:"center" }}>
                  <div style={{ fontSize:72, marginBottom:8 }}>📲</div>
                  <div style={{ fontSize:14, fontWeight:600, marginBottom:4 }}>UPI ID: vhubmobiles@upi</div>
                  <div style={{ fontSize:13, color:MID, marginBottom:12 }}>Scan QR or pay to UPI ID above</div>
                  <div style={{ fontSize:13, color:MID }}>After paying, upload screenshot below</div>
                </div>
              )}
              {(payMethod === "upi" || payMethod === "bank") && (
                <div style={{ marginTop:14 }}>
                  <label style={{ fontSize:13, color:MID, display:"block", marginBottom:8 }}>Upload Payment Screenshot *</label>
                  <div style={{ border:`2px dashed ${B2}`, borderRadius:12, padding:"28px 20px", textAlign:"center", cursor:"pointer" }}>
                    <Upload size={28} color={MID} style={{ marginBottom:8 }} />
                    <div style={{ fontSize:14, color:MID }}>Click to upload screenshot</div>
                    <div style={{ fontSize:12, color:MUTED, marginTop:4 }}>JPG, PNG up to 5MB</div>
                  </div>
                </div>
              )}
              <div style={{ display:"flex", gap:12, marginTop:20 }}>
                <button className="bo" onClick={() => setStep(1)} style={{ padding:"12px 20px", fontSize:14, borderRadius:12 }}>← Back</button>
                <button className="bg" onClick={() => setStep(3)} style={{ flex:1, padding:"13px 0", fontSize:15, borderRadius:12 }}>Place Order →</button>
              </div>
            </div>
          )}
        </div>
        <div className="card" style={{ padding:22, height:"fit-content", position:"sticky", top:90 }}>
          <h3 style={{ fontSize:16, fontWeight:700, marginBottom:16 }}>Order Summary</h3>
          {cart.map(i => (
            <div key={i.id} style={{ display:"flex", gap:10, marginBottom:14 }}>
              <span style={{ fontSize:32 }}>{i.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:500, lineHeight:1.3 }}>{i.name}</div>
                <div style={{ fontSize:12, color:MID }}>{i.condition} · {i.storage} · Qty {i.qty}</div>
                <div style={{ fontSize:14, color:G, fontWeight:600 }}>{fmt(i.price)}</div>
              </div>
            </div>
          ))}
          <div style={{ borderTop:`1px solid ${B}`, paddingTop:14, display:"flex", justifyContent:"space-between" }}>
            <span className="sy" style={{ fontSize:16, fontWeight:700 }}>Total</span>
            <span className="sy" style={{ fontSize:20, fontWeight:800, color:G }}>{fmt(total)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function TrackingPage() {
  const [copied, setCopied] = useState(false)
  const orderId = "VHM2024001"
  const copy = () => { setCopied(true); setTimeout(() => setCopied(false), 2000) }
  return (
    <div className="fi" style={{ maxWidth:760, margin:"0 auto", padding:"40px 20px" }}>
      <h1 className="sy" style={{ fontSize:32, fontWeight:700, marginBottom:8 }}>Track Your <span className="gt">Order</span></h1>
      <div className="card" style={{ padding:24, marginBottom:24 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
          <div>
            <div style={{ fontSize:12, color:MID, letterSpacing:1, marginBottom:4 }}>ORDER ID</div>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <span className="sy" style={{ fontSize:22, fontWeight:700, color:G }}>#{orderId}</span>
              <button onClick={copy} style={{ background:"none", border:`1px solid ${B2}`, borderRadius:8, padding:"4px 10px", cursor:"pointer", color:copied?"#4ade80":MID, display:"flex", alignItems:"center", gap:4, fontSize:12 }}>
                {copied ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy</>}
              </button>
            </div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:12, color:MID, marginBottom:4 }}>ESTIMATED DELIVERY</div>
            <div style={{ fontSize:16, fontWeight:600 }}>Today by 7:00 PM</div>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <div style={{ background:"rgba(96,165,250,0.12)", border:"1px solid rgba(96,165,250,0.3)", borderRadius:10, padding:"8px 14px", fontSize:13, color:"#60a5fa" }}>📦 BLUEDART · BDA2024XYZ</div>
            <button style={{ background:"none", border:`1px solid ${B2}`, borderRadius:10, padding:"8px 12px", cursor:"pointer", color:MID, display:"flex", alignItems:"center", gap:4, fontSize:12 }}>
              <ArrowRight size={13} /> Track on BlueDart
            </button>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding:32 }}>
        <h2 style={{ fontSize:18, fontWeight:700, marginBottom:28 }}>Shipment Progress</h2>
        <div style={{ position:"relative" }}>
          <div style={{ position:"absolute", left:14, top:0, bottom:0, width:2, background:`linear-gradient(${G},${B2})` }} />
          {trackingSteps.map((s, i) => (
            <div key={i} style={{ display:"flex", gap:20, paddingBottom: i === trackingSteps.length-1 ? 0 : 28, position:"relative" }}>
              <div style={{ width:30, height:30, borderRadius:"50%", border:`2px solid ${s.done ? G : s.active ? G : B2}`, background: s.done ? `linear-gradient(135deg,${G},${G2})` : s.active ? "rgba(201,168,76,0.2)" : "#080808", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, zIndex:1, ...(s.active ? { boxShadow:`0 0 0 4px rgba(201,168,76,0.2)` } : {}) }}>
                {s.done ? <Check size={14} color="#000" strokeWidth={3} /> : s.active ? <div style={{ width:8, height:8, borderRadius:"50%", background:G }} /> : <div style={{ width:8, height:8, borderRadius:"50%", background:B2 }} />}
              </div>
              <div style={{ paddingTop:4, opacity: s.done || s.active ? 1 : 0.4 }}>
                <div style={{ fontSize:15, fontWeight:600, color: s.active ? G : s.done ? "#fff" : MID, marginBottom:2 }}>{s.label}</div>
                <div style={{ fontSize:13, color: s.active ? G : MUTED }}>{s.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginTop:16 }}>
        <div className="card" style={{ padding:20 }}>
          <div style={{ fontSize:12, color:MID, marginBottom:8 }}>DELIVERY ADDRESS</div>
          <div style={{ fontSize:14, fontWeight:500 }}>Rahul Kumar</div>
          <div style={{ fontSize:13, color:MID, lineHeight:1.6 }}>Flat 4B, Krishna Towers<br />Benz Circle, Vijayawada - 520010</div>
        </div>
        <div className="card" style={{ padding:20 }}>
          <div style={{ fontSize:12, color:MID, marginBottom:8 }}>ORDER DETAILS</div>
          <div style={{ fontSize:14, fontWeight:500 }}>iPhone 15 Pro Max</div>
          <div style={{ fontSize:13, color:MID }}>256GB · Like New · ₹89,999</div>
          <div style={{ fontSize:13, color:"#4ade80", marginTop:4 }}>🛡 6 Month Warranty</div>
        </div>
      </div>
    </div>
  )
}

function SellPage() {
  const [submitted, setSubmitted] = useState(false)
  const brands = ["Apple","Samsung","OnePlus","Google","Xiaomi","Realme","vivo","OPPO","Motorola","Nokia"]
  const conditions = [{ v:"excellent", l:"Like New", d:"No scratches, full battery health" },{ v:"good", l:"Good", d:"Minor marks, works perfectly" },{ v:"fair", l:"Fair", d:"Visible wear, fully functional" },{ v:"damaged", l:"Damaged", d:"Has defects or damage" }]
  if (submitted) return (
    <div className="fi" style={{ maxWidth:560, margin:"80px auto", padding:"0 20px", textAlign:"center" }}>
      <div style={{ fontSize:80, marginBottom:16 }}>🎉</div>
      <h1 className="sy" style={{ fontSize:32, fontWeight:800, color:G, marginBottom:8 }}>Quote Request Sent!</h1>
      <p style={{ color:MID, fontSize:16, lineHeight:1.7, marginBottom:28 }}>Our team will call you within 30 minutes with the best price for your device. Visit our store at MG Road, Vijayawada to complete the exchange.</p>
      <div style={{ background:"rgba(201,168,76,0.08)", border:"1px solid rgba(201,168,76,0.2)", borderRadius:14, padding:20, marginBottom:24, textAlign:"left" }}>
        {[["Estimated Quote","₹18,000 – ₹22,000"],["Valid Until","24 hours"],["Next Step","Our team will call you"]].map(([k,v]) => (
          <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:10, fontSize:14 }}>
            <span style={{ color:MID }}>{k}</span><span style={{ color:G, fontWeight:600 }}>{v}</span>
          </div>
        ))}
      </div>
      <button onClick={() => setSubmitted(false)} className="bo" style={{ padding:"13px 28px", fontSize:15, borderRadius:14 }}>Submit Another →</button>
    </div>
  )
  return (
    <div className="fi" style={{ maxWidth:760, margin:"0 auto", padding:"40px 20px" }}>
      <div style={{ marginBottom:40 }}>
        <h1 className="sy" style={{ fontSize:40, fontWeight:800, marginBottom:8 }}>Sell Your <span className="gt">Phone</span></h1>
        <p style={{ fontSize:16, color:MID }}>Get the best price for your device. Instant quote, quick cash, zero hassle.</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:32 }}>
        {[["💸","Best Price","We offer market-leading buyback prices"],["⚡","Instant Quote","Get your price in under 30 minutes"],["🏪","Easy Process","Just walk into our MG Road store"],["🛡","Safe & Trusted","5,000+ successful transactions"]].map(([ic,t,d]) => (
          <div key={t} style={{ display:"flex", gap:14, background:"#0a0a0a", border:`1px solid ${B}`, borderRadius:14, padding:20 }}>
            <span style={{ fontSize:32 }}>{ic}</span>
            <div><div style={{ fontWeight:600, fontSize:15, marginBottom:4 }}>{t}</div><div style={{ fontSize:13, color:MID }}>{d}</div></div>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding:32 }}>
        <h2 style={{ fontSize:20, fontWeight:700, marginBottom:24 }}>Device Details</h2>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          <div>
            <label style={{ fontSize:13, color:MID, display:"block", marginBottom:8 }}>Brand *</label>
            <select className="inp" style={{ fontSize:14 }}>
              {brands.map(b => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize:13, color:MID, display:"block", marginBottom:8 }}>Model *</label>
            <input className="inp" placeholder="e.g. iPhone 13 Pro, S23+" style={{ fontSize:14 }} />
          </div>
          <div>
            <label style={{ fontSize:13, color:MID, display:"block", marginBottom:8 }}>Storage</label>
            <select className="inp" style={{ fontSize:14 }}>
              <option>64GB</option><option>128GB</option><option>256GB</option><option>512GB</option><option>1TB</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize:13, color:MID, display:"block", marginBottom:8 }}>Original Purchase Year</label>
            <select className="inp" style={{ fontSize:14 }}>
              <option>2024</option><option>2023</option><option>2022</option><option>2021</option><option>2020 or older</option>
            </select>
          </div>
        </div>
        <div style={{ marginTop:20 }}>
          <label style={{ fontSize:13, color:MID, display:"block", marginBottom:12 }}>Device Condition *</label>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {conditions.map(c => (
              <label key={c.v} style={{ display:"flex", alignItems:"flex-start", gap:12, background:"#0a0a0a", border:`1px solid ${B}`, borderRadius:12, padding:16, cursor:"pointer" }}>
                <input type="radio" name="condition" value={c.v} style={{ marginTop:3, accentColor:G }} />
                <div>
                  <div style={{ fontSize:14, fontWeight:600 }}>{c.l}</div>
                  <div style={{ fontSize:12, color:MID, marginTop:2 }}>{c.d}</div>
                </div>
              </label>
            ))}
          </div>
        </div>
        <div style={{ marginTop:20 }}>
          <label style={{ fontSize:13, color:MID, display:"block", marginBottom:8 }}>Your Name & Phone</label>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            <input className="inp" placeholder="Full Name" style={{ fontSize:14 }} />
            <input className="inp" placeholder="+91 99999 00000" style={{ fontSize:14 }} />
          </div>
        </div>
        <div style={{ marginTop:20 }}>
          <label style={{ fontSize:13, color:MID, display:"block", marginBottom:8 }}>Upload Device Photos (optional)</label>
          <div style={{ border:`2px dashed ${B2}`, borderRadius:12, padding:"24px 20px", textAlign:"center", cursor:"pointer" }}>
            <Upload size={28} color={MUTED} style={{ marginBottom:8 }} />
            <div style={{ fontSize:14, color:MID }}>Drop photos here or click to upload</div>
            <div style={{ fontSize:12, color:MUTED, marginTop:4 }}>JPG, PNG · Max 10 photos</div>
          </div>
        </div>
        <button className="bg" onClick={() => setSubmitted(true)} style={{ width:"100%", marginTop:24, padding:"16px 0", fontSize:16, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
          <Send size={18} /> Get Instant Quote
        </button>
      </div>
    </div>
  )
}

function AccountPage({ setPage }) {
  return (
    <div className="fi" style={{ maxWidth:1000, margin:"0 auto", padding:"40px 20px" }}>
      <div style={{ display:"flex", alignItems:"center", gap:20, marginBottom:36 }}>
        <div style={{ width:64, height:64, borderRadius:20, background:`linear-gradient(135deg,${G},${G2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, fontWeight:800, color:"#000", fontFamily:"'Syne',sans-serif" }}>R</div>
        <div>
          <h1 className="sy" style={{ fontSize:26, fontWeight:700 }}>Rahul Kumar</h1>
          <div style={{ fontSize:14, color:MID }}>rahul.kumar@gmail.com · Member since 2022</div>
        </div>
        <button style={{ marginLeft:"auto", background:"none", border:`1px solid ${B2}`, borderRadius:10, padding:"8px 16px", cursor:"pointer", color:MID, fontSize:13, display:"flex", alignItems:"center", gap:6 }}>
          <Settings size={14} /> Settings
        </button>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"220px 1fr", gap:24 }}>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {[["📦","My Orders","4 orders"],["🔄","Returns","0 active"],["❤️","Wishlist","6 saved"],["📍","Addresses","2 saved"],["🔔","Notifications","3 new"],["⚙️","Settings",""]].map(([ic,l,c]) => (
            <div key={l} className="ch" style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px", borderRadius:12, background:"#0a0a0a", border:`1px solid ${B}`, cursor:"pointer" }}>
              <span>{ic}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:500 }}>{l}</div>
                {c && <div style={{ fontSize:12, color:MID }}>{c}</div>}
              </div>
              <ChevronRight size={14} color={MUTED} />
            </div>
          ))}
        </div>
        <div>
          <h2 style={{ fontSize:18, fontWeight:700, marginBottom:16 }}>Recent Orders</h2>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {recentOrders.slice(0,3).map(o => {
              const sc = statusColor(o.status)
              return (
                <div key={o.id} className="card" style={{ padding:20, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
                  <div style={{ display:"flex", gap:14, alignItems:"center" }}>
                    <div style={{ fontSize:40 }}>📱</div>
                    <div>
                      <div style={{ fontSize:15, fontWeight:600, marginBottom:3 }}>{o.product}</div>
                      <div style={{ fontSize:12, color:MID }}>#{o.id} · {o.date}</div>
                    </div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:18, fontWeight:700, color:G, marginBottom:6 }}>{fmt(o.amount)}</div>
                    <span style={{ fontSize:12, fontWeight:700, padding:"4px 10px", borderRadius:8, color:sc.color, background:sc.bg, border:`1px solid ${sc.border}` }}>{o.status}</span>
                  </div>
                  <button className="bo" onClick={() => {}} style={{ padding:"8px 18px", fontSize:13, borderRadius:10 }}>Track →</button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function AdminPage() {
  const [adminTab, setAdminTab] = useState("dashboard")
  const [stockEdit, setStockEdit] = useState(null)
  const stats = [{ label:"Total Revenue", value:"₹12,76,999", change:"+18.4%", icon:"📈", up:true },{ label:"Total Orders", value:"258", change:"+12.1%", icon:"📦", up:true },{ label:"Products", value:"127", change:"+5", icon:"📱", up:true },{ label:"Customers", value:"1,432", change:"+89", icon:"👥", up:true }]
  const tabs = [["dashboard","📊 Dashboard"],["orders","📦 Orders"],["products","📱 Products"],["coupons","🏷 Coupons"],["users","👥 Users"]]
  return (
    <div className="fi" style={{ display:"flex", minHeight:"100vh", background:BG }}>
      <div style={{ width:240, background:"#080808", borderRight:`1px solid ${B}`, padding:"24px 16px", flexShrink:0, position:"sticky", top:0, height:"100vh", overflowY:"auto" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:28 }}>
          <div style={{ width:32, height:32, borderRadius:8, background:`linear-gradient(135deg,${G},${G2})`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:14, color:"#000" }}>V</div>
          <div>
            <div className="sy" style={{ fontSize:14, fontWeight:700 }}>V HUB ADMIN</div>
            <div style={{ fontSize:10, color:MUTED, letterSpacing:1 }}>CONTROL PANEL</div>
          </div>
        </div>
        {tabs.map(([v,l]) => (
          <button key={v} onClick={() => setAdminTab(v)} style={{ width:"100%", display:"flex", alignItems:"center", gap:10, padding:"11px 14px", borderRadius:10, background: adminTab===v ? "rgba(201,168,76,0.1)" : "transparent", border: adminTab===v ? `1px solid rgba(201,168,76,0.3)` : "1px solid transparent", color: adminTab===v ? G : MID, cursor:"pointer", fontFamily:"'Outfit',sans-serif", fontSize:14, fontWeight: adminTab===v ? 600 : 400, marginBottom:4, textAlign:"left" }}>{l}</button>
        ))}
        <div style={{ marginTop:"auto", paddingTop:24, borderTop:`1px solid ${B}` }}>
          <button style={{ width:"100%", display:"flex", alignItems:"center", gap:10, padding:"10px 14px", borderRadius:10, background:"transparent", border:"none", color:"#ef4444", cursor:"pointer", fontFamily:"'Outfit',sans-serif", fontSize:13 }}>
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:"28px 28px" }}>
        {adminTab === "dashboard" && (
          <div>
            <div style={{ marginBottom:24 }}>
              <h1 className="sy" style={{ fontSize:28, fontWeight:700 }}>Dashboard</h1>
              <p style={{ color:MID, fontSize:14 }}>V Hub Mobiles — Admin Overview</p>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:28 }}>
              {stats.map(s => (
                <div key={s.label} style={{ background:"#0a0a0a", border:`1px solid ${B}`, borderRadius:14, padding:20 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                    <span style={{ fontSize:11, color:MID, letterSpacing:1 }}>{s.label.toUpperCase()}</span>
                    <span style={{ fontSize:20 }}>{s.icon}</span>
                  </div>
                  <div className="sy" style={{ fontSize:26, fontWeight:700, marginBottom:6 }}>{s.value}</div>
                  <div style={{ fontSize:13, color: s.up ? "#4ade80" : "#ef4444" }}>{s.change} this month</div>
                </div>
              ))}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:20 }}>
              <div className="card" style={{ padding:24 }}>
                <div style={{ fontSize:16, fontWeight:700, marginBottom:20 }}>Revenue (6 Months)</div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={G} stopOpacity={0.2} />
                        <stop offset="95%" stopColor={G} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" tick={{ fill:MID, fontSize:12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill:MID, fontSize:11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} />
                    <Tooltip contentStyle={{ background:"#111", border:`1px solid ${B}`, borderRadius:10, color:"#fff", fontSize:13 }} formatter={v => [fmt(v), "Revenue"]} />
                    <Area type="monotone" dataKey="revenue" stroke={G} strokeWidth={2} fill="url(#rev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="card" style={{ padding:24 }}>
                <div style={{ fontSize:16, fontWeight:700, marginBottom:20 }}>Orders per Month</div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={revenueData}>
                    <XAxis dataKey="month" tick={{ fill:MID, fontSize:12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill:MID, fontSize:11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background:"#111", border:`1px solid ${B}`, borderRadius:10, color:"#fff", fontSize:13 }} />
                    <Bar dataKey="orders" fill={G} radius={[6,6,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="card" style={{ padding:24, marginTop:20 }}>
              <div style={{ fontSize:16, fontWeight:700, marginBottom:20 }}>Recent Orders</div>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr>{["Order ID","Customer","Product","Amount","Status","Date"].map(h => <th key={h} style={{ textAlign:"left", fontSize:12, color:MUTED, fontWeight:600, letterSpacing:1, padding:"0 12px 12px", borderBottom:`1px solid ${B}` }}>{h.toUpperCase()}</th>)}</tr>
                </thead>
                <tbody>
                  {recentOrders.map(o => {
                    const sc = statusColor(o.status)
                    return (
                      <tr key={o.id}>
                        {[`#${o.id}`, o.customer, o.product, fmt(o.amount)].map((v,i) => (
                          <td key={i} style={{ padding:"14px 12px", fontSize:14, borderBottom:`1px solid ${B}`, color: i===3 ? G : "#fff", fontWeight: i===3 ? 600 : 400 }}>{v}</td>
                        ))}
                        <td style={{ padding:"14px 12px", borderBottom:`1px solid ${B}` }}>
                          <span style={{ fontSize:12, fontWeight:600, padding:"4px 10px", borderRadius:8, color:sc.color, background:sc.bg, border:`1px solid ${sc.border}`, whiteSpace:"nowrap" }}>{o.status}</span>
                        </td>
                        <td style={{ padding:"14px 12px", fontSize:13, color:MID, borderBottom:`1px solid ${B}` }}>{o.date}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {adminTab === "orders" && (
          <div>
            <h1 className="sy" style={{ fontSize:28, fontWeight:700, marginBottom:24 }}>Order Management</h1>
            <div style={{ display:"flex", gap:10, marginBottom:20, flexWrap:"wrap" }}>
              {["All","Payment Pending","Confirmed","Processing","Shipped","Delivered"].map(s => (
                <button key={s} style={{ background:"#0a0a0a", border:`1px solid ${B}`, borderRadius:10, padding:"8px 16px", cursor:"pointer", color:MID, fontSize:13, fontFamily:"'Outfit',sans-serif" }}>{s}</button>
              ))}
            </div>
            <div className="card" style={{ padding:24 }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr>{["Order ID","Customer","Product","Amount","Status","Action"].map(h => <th key={h} style={{ textAlign:"left", fontSize:12, color:MUTED, fontWeight:600, letterSpacing:1, padding:"0 12px 12px", borderBottom:`1px solid ${B}` }}>{h.toUpperCase()}</th>)}</tr>
                </thead>
                <tbody>
                  {recentOrders.map(o => {
                    const sc = statusColor(o.status)
                    return (
                      <tr key={o.id}>
                        <td style={{ padding:"14px 12px", fontSize:13, fontWeight:600, borderBottom:`1px solid ${B}`, color:G }}>#{o.id}</td>
                        <td style={{ padding:"14px 12px", fontSize:14, borderBottom:`1px solid ${B}` }}>{o.customer}</td>
                        <td style={{ padding:"14px 12px", fontSize:14, borderBottom:`1px solid ${B}` }}>{o.product}</td>
                        <td style={{ padding:"14px 12px", fontSize:14, fontWeight:600, color:G, borderBottom:`1px solid ${B}` }}>{fmt(o.amount)}</td>
                        <td style={{ padding:"14px 12px", borderBottom:`1px solid ${B}` }}>
                          <span style={{ fontSize:12, fontWeight:600, padding:"4px 10px", borderRadius:8, color:sc.color, background:sc.bg, border:`1px solid ${sc.border}` }}>{o.status}</span>
                        </td>
                        <td style={{ padding:"14px 12px", borderBottom:`1px solid ${B}` }}>
                          <div style={{ display:"flex", gap:8 }}>
                            <button style={{ background:"rgba(201,168,76,0.1)", border:`1px solid rgba(201,168,76,0.3)`, borderRadius:8, padding:"6px 12px", cursor:"pointer", color:G, fontSize:12 }}>Update</button>
                            <button style={{ background:"rgba(96,165,250,0.1)", border:"1px solid rgba(96,165,250,0.3)", borderRadius:8, padding:"6px 12px", cursor:"pointer", color:"#60a5fa", fontSize:12 }}>View</button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {adminTab === "products" && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
              <h1 className="sy" style={{ fontSize:28, fontWeight:700 }}>Product Management</h1>
              <button className="bg" style={{ padding:"11px 24px", fontSize:14, borderRadius:12, display:"flex", alignItems:"center", gap:8 }}>
                <Plus size={16} /> Add Product
              </button>
            </div>
            <div style={{ display:"grid", gap:12 }}>
              {products.map(p => (
                <div key={p.id} className="card" style={{ padding:18, display:"flex", alignItems:"center", gap:16, flexWrap:"wrap" }}>
                  <span style={{ fontSize:40 }}>{p.emoji}</span>
                  <div style={{ flex:1, minWidth:160 }}>
                    <div style={{ fontSize:15, fontWeight:600 }}>{p.name}</div>
                    <div style={{ fontSize:12, color:MID }}>{p.brand} · {p.condition} · {p.storage}</div>
                  </div>
                  <div style={{ textAlign:"center" }}>
                    <div style={{ fontSize:18, fontWeight:700, color:G }}>{fmt(p.price)}</div>
                    <div style={{ fontSize:12, color:MUTED, textDecoration:"line-through" }}>{fmt(p.orig)}</div>
                  </div>
                  <div style={{ textAlign:"center" }}>
                    {stockEdit === p.id ? (
                      <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                        <input defaultValue={p.stock} style={{ width:60, background:"#0a0a0a", border:`1px solid ${B2}`, borderRadius:8, padding:"6px 10px", color:"#fff", fontSize:14, outline:"none" }} />
                        <button onClick={() => setStockEdit(null)} style={{ background:`linear-gradient(135deg,${G},${G2})`, border:"none", borderRadius:8, padding:"6px 10px", cursor:"pointer", color:"#000", fontSize:12, fontWeight:600 }}>Save</button>
                      </div>
                    ) : (
                      <div onClick={() => setStockEdit(p.id)} style={{ cursor:"pointer" }}>
                        <div style={{ fontSize:15, fontWeight:600, color: p.stock <= 3 ? "#ef4444" : "#4ade80" }}>{p.stock} units</div>
                        <div style={{ fontSize:11, color:MUTED }}>tap to edit</div>
                      </div>
                    )}
                  </div>
                  <div style={{ display:"flex", gap:8 }}>
                    <button style={{ background:"rgba(201,168,76,0.1)", border:`1px solid rgba(201,168,76,0.3)`, borderRadius:8, padding:"8px 14px", cursor:"pointer", color:G, fontSize:13 }}>✏️ Edit</button>
                    <button style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)", borderRadius:8, padding:"8px 14px", cursor:"pointer", color:"#ef4444", fontSize:13 }}>🗑 Del</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {adminTab === "coupons" && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
              <h1 className="sy" style={{ fontSize:28, fontWeight:700 }}>Coupon Management</h1>
              <button className="bg" style={{ padding:"11px 24px", fontSize:14, borderRadius:12 }}>+ Create Coupon</button>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:16 }}>
              {[{ code:"VHUB100", type:"Flat", value:100, usage:"142/500", expiry:"30 Jun", active:true },{ code:"FIRST500", type:"Flat", value:500, usage:"28/100", expiry:"31 Dec", active:true },{ code:"FLAT1000", type:"Flat", value:1000, usage:"15/50", expiry:"30 Jun", active:true },{ code:"SUMMER20", type:"20%", value:"20%", usage:"0/200", expiry:"30 Aug", active:false }].map(c => (
                <div key={c.code} className="card" style={{ padding:22 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
                    <span className="sy" style={{ fontSize:20, fontWeight:700, color:G, letterSpacing:2 }}>{c.code}</span>
                    <span style={{ fontSize:12, fontWeight:700, padding:"4px 10px", borderRadius:8, color: c.active ? "#4ade80" : MUTED, background: c.active ? "rgba(34,197,94,0.1)" : "rgba(128,128,128,0.1)", border:`1px solid ${c.active ? "rgba(34,197,94,0.3)" : B2}` }}>{c.active ? "ACTIVE" : "PAUSED"}</span>
                  </div>
                  {[["Type", c.type+" discount"],["Discount", typeof c.value === "number" ? `₹${c.value}` : c.value],["Usage", c.usage],["Expires", c.expiry]].map(([k,v]) => (
                    <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:8, fontSize:13 }}>
                      <span style={{ color:MID }}>{k}</span><span style={{ fontWeight:500 }}>{v}</span>
                    </div>
                  ))}
                  <div style={{ display:"flex", gap:8, marginTop:14 }}>
                    <button style={{ flex:1, background:"rgba(201,168,76,0.1)", border:`1px solid rgba(201,168,76,0.3)`, borderRadius:8, padding:"8px 0", cursor:"pointer", color:G, fontSize:13 }}>Edit</button>
                    <button style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)", borderRadius:8, padding:"8px 14px", cursor:"pointer", color:"#ef4444", fontSize:13 }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {adminTab === "users" && (
          <div>
            <h1 className="sy" style={{ fontSize:28, fontWeight:700, marginBottom:24 }}>User Management</h1>
            <div style={{ display:"flex", gap:16, marginBottom:24 }}>
              {[["Total Users","1,432","📊"],["Active This Month","389","⚡"],["New This Week","24","🆕"]].map(([l,v,ic]) => (
                <div key={l} style={{ flex:1, background:"#0a0a0a", border:`1px solid ${B}`, borderRadius:14, padding:"18px 20px", display:"flex", gap:12, alignItems:"center" }}>
                  <span style={{ fontSize:32 }}>{ic}</span>
                  <div><div className="sy" style={{ fontSize:24, fontWeight:700, color:G }}>{v}</div><div style={{ fontSize:13, color:MID }}>{l}</div></div>
                </div>
              ))}
            </div>
            <div className="card" style={{ padding:24 }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr>{["User","Email","Orders","Total Spent","Joined","Action"].map(h => <th key={h} style={{ textAlign:"left", fontSize:12, color:MUTED, fontWeight:600, letterSpacing:1, padding:"0 12px 12px", borderBottom:`1px solid ${B}` }}>{h.toUpperCase()}</th>)}</tr>
                </thead>
                <tbody>
                  {[{ name:"Rahul Kumar", email:"rahul@gmail.com", orders:4, spent:178997, joined:"Jan 2023" },{ name:"Priya Sharma", email:"priya@gmail.com", orders:2, spent:109999, joined:"Mar 2023" },{ name:"Arun Reddy", email:"arun@gmail.com", orders:3, spent:142997, joined:"Jun 2023" },{ name:"Deepa Rao", email:"deepa@gmail.com", orders:1, spent:44999, joined:"Oct 2023" }].map(u => (
                    <tr key={u.name}>
                      <td style={{ padding:"14px 12px", borderBottom:`1px solid ${B}` }}>
                        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                          <div style={{ width:32, height:32, borderRadius:10, background:`linear-gradient(135deg,${G},${G2})`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:13, color:"#000" }}>{u.name[0]}</div>
                          <span style={{ fontSize:14, fontWeight:500 }}>{u.name}</span>
                        </div>
                      </td>
                      <td style={{ padding:"14px 12px", fontSize:13, color:MID, borderBottom:`1px solid ${B}` }}>{u.email}</td>
                      <td style={{ padding:"14px 12px", fontSize:14, borderBottom:`1px solid ${B}` }}>{u.orders}</td>
                      <td style={{ padding:"14px 12px", fontSize:14, fontWeight:600, color:G, borderBottom:`1px solid ${B}` }}>{fmt(u.spent)}</td>
                      <td style={{ padding:"14px 12px", fontSize:13, color:MID, borderBottom:`1px solid ${B}` }}>{u.joined}</td>
                      <td style={{ padding:"14px 12px", borderBottom:`1px solid ${B}` }}>
                        <button style={{ background:"rgba(96,165,250,0.1)", border:"1px solid rgba(96,165,250,0.3)", borderRadius:8, padding:"6px 14px", cursor:"pointer", color:"#60a5fa", fontSize:12 }}>View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function AccessoriesPage({ cart, setCart, setPage, setSelectedProduct }) {
  return (
    <div className="fi" style={{ maxWidth:1280, margin:"0 auto", padding:"32px 20px" }}>
      <h1 className="sy" style={{ fontSize:32, fontWeight:700, marginBottom:8 }}>Accessories <span className="gt">Store</span></h1>
      <p style={{ color:MID, marginBottom:28 }}>Chargers, cases, earbuds, smartwatches and more</p>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:20 }}>
        {accessories.map(a => (
          <div key={a.id} className="card ch" style={{ padding:0, overflow:"hidden" }}>
            <div style={{ fontSize:72, display:"flex", alignItems:"center", justifyContent:"center", height:140, background:"#080808" }}>{a.emoji}</div>
            <div style={{ padding:16 }}>
              <div style={{ fontSize:11, color:MID, letterSpacing:1, marginBottom:4 }}>{a.brand.toUpperCase()}</div>
              <div style={{ fontSize:15, fontWeight:600, marginBottom:10 }}>{a.name}</div>
              <div style={{ display:"flex", alignItems:"baseline", gap:8, marginBottom:14 }}>
                <span className="sy" style={{ fontSize:20, fontWeight:700, color:G }}>{fmt(a.price)}</span>
                <span style={{ fontSize:12, color:MUTED, textDecoration:"line-through" }}>{fmt(a.orig)}</span>
              </div>
              <button className="bg" onClick={() => setCart([...cart.filter(c=>c.id!==a.id),{...a,qty:1}])} style={{ width:"100%", padding:"11px 0", fontSize:14 }}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const [page, setPage] = useState("home")
  const [cart, setCart] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)

  return (
    <>
      <style>{css}</style>
      <div className="vr">
        <div style={{ background:`linear-gradient(90deg,${G},#e8643a,${G})`, padding:"8px 20px", textAlign:"center", fontSize:12, fontWeight:600, color:"#000", letterSpacing:1 }}>
          ⚡ FLASH SALE: Up to 55% OFF on Premium Phones · Free Delivery above ₹30,000 · Call: +91 99999 00000
        </div>
        <Navbar page={page} setPage={setPage} cart={cart} setCart={setCart} />
        {page === "home" && <HomePage setPage={setPage} setSelectedProduct={setSelectedProduct} cart={cart} setCart={setCart} />}
        {page === "shop" && <ShopPage setPage={setPage} setSelectedProduct={setSelectedProduct} cart={cart} setCart={setCart} />}
        {page === "accessories" && <AccessoriesPage cart={cart} setCart={setCart} setPage={setPage} setSelectedProduct={setSelectedProduct} />}
        {page === "product" && selectedProduct && <ProductPage product={selectedProduct} setPage={setPage} cart={cart} setCart={setCart} />}
        {page === "cart" && <CartPage cart={cart} setCart={setCart} setPage={setPage} />}
        {page === "checkout" && <CheckoutPage cart={cart} setPage={setPage} />}
        {page === "tracking" && <TrackingPage />}
        {page === "sell" && <SellPage />}
        {page === "account" && <AccountPage setPage={setPage} />}
        {page === "admin" && <AdminPage />}
      </div>
    </>
  )
}