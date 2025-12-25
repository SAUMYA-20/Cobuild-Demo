"use client";
import React from "react";
import {
  AreaChart,
  Area,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Bell,
  HelpCircle,
  Settings,
  Folder,
  FileCode,
  Calendar,
  ChevronDown,
  Minus,
  Star,
} from "lucide-react";
import Image from "next/image";

const mainGraphData = [
  { name: "Jan", val: 2000, layer: 1200 },
  { name: "Feb", val: 2400, layer: 1800 },
  { name: "Mar", val: 3200, layer: 2800 },
  { name: "Apr", val: 2800, layer: 2200 },
  { name: "May", val: 3800, layer: 2600 },
  { name: "Jun", val: 4892, layer: 3200 },
  { name: "Jul", val: 3400, layer: 2800 },
  { name: "Aug", val: 4200, layer: 3000 },
  { name: "Sep", val: 3800, layer: 2600 },
  { name: "Oct", val: 3200, layer: 2200 },
];

const nftSparklines = [
  {
    label: "Lorem Ipsum",
    val: "$32,567",
    change: "+8%",
    strokeColor: "#10b981", // Green
    data: [{ v: 10 }, { v: 40 }, { v: 20 }, { v: 60 }, { v: 30 }, { v: 80 }],
  },
  {
    label: "Lorem Ipsum",
    val: "$10,567",
    change: "+3%",
    strokeColor: "#f26522", // Orange
    data: [{ v: 30 }, { v: 10 }, { v: 50 }, { v: 20 }, { v: 40 }, { v: 30 }],
  },
  {
    label: "Other",
    val: "$2,567",
    change: "+24%",
    strokeColor: "#ffffff", // White
    data: [{ v: 80 }, { v: 60 }, { v: 70 }, { v: 40 }, { v: 50 }, { v: 20 }],
  },
];

const tokenData = [
  { name: "Bored Ape", value: 40, color: "#f26522" },
  { name: "CryptoPunks", value: 25, color: "#ea580c" },
  { name: "Decentraland", value: 15, color: "#c2410c" },
  { name: "Axie", value: 10, color: "#9a3412" },
  { name: "Other", value: 10, color: "#7c2d12" },
];

const assetRows = [
  {
    name: "Crypto Punks",
    price: "$10,000",
    current: "$22,000",
    roi: "+120%",
    pos: true,
  },
  {
    name: "Decentraland (Land)",
    price: "$5,000",
    current: "$6,000",
    roi: "+20%",
    pos: true,
  },
  {
    name: "Axie Infinity (Axies)",
    price: "$1,000",
    current: "$700",
    roi: "-30%",
    pos: false,
  },
];

const futurePlan = [
  {
    time: "Today",
    title: "The Sandbox LAND",
    desc: "Potential 15% value increase from Alpha Season 4 (Q4 2025).",
  },
  {
    time: "Yesterday",
    title: "Axie Infinity",
    desc: "Estimated airdrop of 50 AXS per Axie for holders (Q3 2025).",
  },
  {
    time: "CryptoPunks",
    title: "Metaverse Integration",
    desc: "Potential 20% value increase (Q1 2026).",
  },
];

export default function CoBuildDashboard() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white pb-12">
      {/* 1. NAVBAR */}
      <nav className="p-6">
        <div className="mx-auto max-w-7xl h-20 bg-[#262626] rounded-full border border-white/5 flex items-center justify-between px-10 shadow-2xl">
          <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="CoBuild Logo"
              width={120} 
              height={40} 
              priority 
              className="object-contain"
            />
          </div>

          <div className="hidden lg:flex items-center gap-1 bg-black/20 p-1.5 rounded-full">
            <button className="px-8 py-2.5 bg-[#f26522] text-white text-sm font-semibold rounded-full shadow-lg">
              Investor Dashboard
            </button>
            <button className="px-8 py-2.5 text-gray-400 hover:text-white text-sm font-semibold transition-colors">
              Wallet
            </button>
            <button className="px-8 py-2.5 text-gray-400 hover:text-white text-sm font-semibold transition-colors">
              Community
            </button>
          </div>

          <div className="flex items-center gap-3">
            {[Bell, HelpCircle, Settings].map((Icon, i) => (
              <button
                key={i}
                className="p-3 bg-[#333333] hover:bg-[#404040] text-gray-300 rounded-full border border-white/5 transition-all"
              >
                <Icon size={20} />
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6">
        {/* 2. SUB-HEADER */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-gray-500 text-sm mb-1">Welcome Back!</p>
            <h1 className="text-4xl font-bold tracking-tight">Bimo</h1>
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-[#d97706] hover:bg-[#b45309] px-6 py-3 rounded-xl font-bold text-sm transition-colors shadow-lg">
              <Folder size={18} /> My Projects
            </button>
            <button className="flex items-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] px-6 py-3 rounded-xl font-bold text-sm transition-colors shadow-lg">
              <FileCode size={18} /> Smart Contact (Log)
            </button>
          </div>
        </div>

        {/* 3. MAIN EQUAL PARTITION GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT COLUMN */}
          <div className="space-y-8">
            {/* Total Invested Section */}
            <section className="bg-[#141414] rounded-[32px] p-8 border border-white/5 shadow-xl">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold">Total Invested</h2>
                <div className="flex bg-[#0a0a0a] rounded-full p-1 border border-white/10">
                  <span className="px-4 py-2 text-[10px] font-bold border-r border-white/10 text-gray-400 uppercase tracking-tighter">
                    Fiat Wallet : <span className="text-white">$9,385.34</span>
                  </span>
                  <span className="px-4 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                    Token Value : <span className="text-white">$2,578.32</span>
                  </span>
                </div>
              </div>

              <div className="bg-[#1c1c1c] rounded-3xl p-6 relative overflow-hidden mb-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                    NFT
                  </span>
                  <button className="text-[10px] bg-[#333] px-3 py-1.5 rounded-lg text-gray-300 flex items-center gap-1 font-bold">
                    Realized <ChevronDown size={12} />
                  </button>
                </div>

                <div className="h-[220px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mainGraphData}>
                      <defs>
                        {/* The foreground orange glow */}
                        <linearGradient
                          id="orangeGrad"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#f26522"
                            stopOpacity={0.4}
                          />
                          <stop
                            offset="95%"
                            stopColor="#f26522"
                            stopOpacity={0}
                          />
                        </linearGradient>
                        <linearGradient
                          id="greyMountain"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#ffffff"
                            stopOpacity={0.15}
                          />
                          <stop
                            offset="95%"
                            stopColor="#ffffff"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="layer"
                        stroke="none"
                        fill="url(#greyMountain)"
                        fillOpacity={1}
                      />

                      <Area
                        type="monotone"
                        dataKey="val"
                        stroke="#f26522"
                        strokeWidth={3}
                        fill="transparent"
                        fillOpacity={1}
                      />
                      <Tooltip content={<CustomTooltip />} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex justify-between items-center mt-3 w-full px-1">
                  {mainGraphData.map((d, i) => (
                    <span
                      key={i}
                      className={`px-2.5 py-0.5 rounded-full text-[9px] font-black cursor-pointer transition-all ${
                        d.name === "Jun"
                          ? "bg-[#f26522] text-white "
                          : "bg-[#2a2a2a] text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      {d.name}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex justify-between items-end">
                  <div>
                    <p className="text-3xl font-black tracking-tight">
                      $34,742.00
                    </p>
                    <p className="text-[11px] text-gray-500 mt-1 italic font-medium">
                      This is $54.00 less than last month
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1c1c1c] p-6 rounded-[24px] border border-white/5 space-y-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black uppercase tracking-widest text-gray-400">
                      NFT
                    </span>
                    <span className="text-[10px] bg-[#333] px-2 py-1 rounded text-gray-400 flex items-center gap-1 font-bold">
                      Monthly <ChevronDown size={10} />
                    </span>
                  </div>
                  {nftSparklines.map((nft, i) => (
                    <div key={i} className="mb-4 last:mb-0">
                      <div className="flex justify-between items-end mb-1">
                        <p className="text-[11px] text-gray-500 italic">
                          {nft.label}{" "}
                          <b className="text-white not-italic ml-1 font-black">
                            {nft.val}
                          </b>
                        </p>
                        <span
                          className="text-[10px] font-black"
                          style={{ color: nft.strokeColor }}
                        >
                          {nft.change}
                        </span>
                      </div>
                      <div className="h-10 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={nft.data}>
                            <defs>
                              <linearGradient
                                id="greySparkGrad"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                              >
                                <stop
                                  offset="5%"
                                  stopColor="#ffffff"
                                  stopOpacity={0.15}
                                />
                                <stop
                                  offset="95%"
                                  stopColor="#ffffff"
                                  stopOpacity={0}
                                />
                              </linearGradient>
                            </defs>

                            {/* Layer 1: The shared grey area mountain */}
                            <Area
                              type="monotone"
                              dataKey="v"
                              stroke="none"
                              fill="url(#greySparkGrad)"
                              fillOpacity={1}
                              isAnimationActive={false}
                            />

                            {/* Layer 2: The distinct colored stroke line with NO fill */}
                            <Area
                              type="monotone"
                              dataKey="v"
                              stroke={nft.strokeColor}
                              strokeWidth={2}
                              fill="transparent"
                              isAnimationActive={false}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-[#1c1c1c] p-6 rounded-[24px] border border-white/5 flex flex-col items-center">
                  <p className="text-xs font-black uppercase tracking-widest text-gray-400 self-start mb-4">
                    Token Balance
                  </p>
                  <div className="relative w-full h-32 flex items-center justify-center overflow-hidden">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={tokenData}
                          innerRadius={60}
                          outerRadius={85}
                          dataKey="value"
                          startAngle={180}
                          endAngle={0}
                          paddingAngle={0}
                          cx="50%"
                          cy="100%"
                        >
                          {tokenData.map((e, i) => (
                            <Cell key={i} fill={e.color} stroke="none" />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute bottom-2 text-center">
                      <p className="text-[10px] text-gray-500 font-black uppercase">
                        Total
                      </p>
                      <p className="text-xl font-black">$15,250</p>
                    </div>
                  </div>
                  <div className="w-full mt-4 space-y-2">
                    {tokenData.map((t, i) => (
                      <div
                        key={i}
                        className="flex justify-between items-center text-[10px]"
                      >
                        <span className="flex items-center gap-2 text-gray-500 font-bold uppercase tracking-tighter">
                          <div
                            className="w-2 h-2 rounded-sm shadow-sm"
                            style={{ backgroundColor: t.color }}
                          />{" "}
                          {t.name}
                        </span>
                        <span className="text-white font-black">
                          {t.value}%{" "}
                          <span className="text-gray-500 ml-1 font-bold">
                            $6.100
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Transaction History Section */}
            <section className="bg-[#141414] rounded-[32px] p-6 border border-white/5 shadow-xl">
              <div className="flex justify-between items-center mb-4">
                {" "}
                {/* Reduced margin bottom */}
                <h2 className="text-xl font-bold">Transaction History</h2>
                <div className="flex items-center gap-2 bg-[#1c1c1c] p-1.5 rounded-lg border border-white/5">
                  <span className="p-1 bg-[#333] rounded-md shadow-inner text-gray-300">
                    <ChevronDown size={14} className="rotate-90" />
                  </span>
                  <div className="flex items-center gap-2 px-3 text-[10px] text-gray-400 font-black uppercase tracking-widest">
                    <Calendar size={14} /> 11 Nov - 11 Dec, 2026{" "}
                    <ChevronDown size={12} />
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <TransactionItem
                  date="Today"
                  title="Investment From Jan Doe"
                  amount="$3.512.21"
                  time="11:23"
                  icon={<span className="text-white font-black">$</span>}
                />
                <TransactionItem
                  date="Yesterday"
                  title="Pay Out Jan Doe"
                  amount="-$1.512.21"
                  time="11:23"
                  icon={<Minus size={16} />}
                />
                <TransactionItem
                  title="Staking Reward Jan Doe"
                  amount="$1.512.21"
                  time="11:23"
                  icon={<Star size={16} className="fill-white" />}
                />
                <TransactionItem
                  title="Pay Out Jan Doe"
                  amount="-$1.512.21"
                  time="11:23"
                  icon={<Minus size={16} />}
                />
                <TransactionItem
                  title="Staking Reward Jan Doe"
                  amount="$1.512.21"
                  time="11:23"
                  icon={<Star size={16} className="fill-white" />}
                />
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN */}
          <section className="space-y-8">
            <div className="bg-[#141414] rounded-[32px] p-8 border border-white/5 shadow-xl">
              <h2 className="text-sm font-black text-gray-400 mb-8 uppercase tracking-[0.2em]">
                Digital Asset Performance / Investment Performance
              </h2>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  {
                    label: "Portfolio Value",
                    val: "$150,000 USD",
                    sub: "8.5% Vs Last Month",
                  },
                  { label: "Total ROI", val: "+25.0%", sub: "2.1% Today" },
                  {
                    label: "UNREALIZED P/L",
                    val: "+$30,000 USD",
                    sub: "$2,500 Today",
                  },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="bg-[#1c1c1c] p-5 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-[#f26522]/30 transition-all"
                  >
                    <p className="text-[10px] text-gray-500 mb-2 uppercase font-black tracking-wider">
                      {stat.label}
                    </p>
                    <p className="text-base font-black mb-1">{stat.val}</p>
                    <p className="text-[9px] text-[#f26522] font-black">
                      ↑ {stat.sub}
                    </p>
                    <div className="h-8 w-full mt-2 opacity-30 group-hover:opacity-100 transition-opacity">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={mainGraphData}>
                          <defs>
                            <linearGradient
                              id="greyMountain"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="5%"
                                stopColor="#ffffff"
                                stopOpacity={0.12}
                              />
                              <stop
                                offset="95%"
                                stopColor="#ffffff"
                                stopOpacity={0}
                              />
                            </linearGradient>
                          </defs>
                          <Area
                            type="monotone"
                            dataKey="layer"
                            stroke="none"
                            fill="url(#greyMountain)"
                            fillOpacity={1}
                          />
                          <Area
                            type="monotone"
                            dataKey="val"
                            stroke="#f26522"
                            strokeWidth={2.5}
                            fill="transparent"
                            dot={false}
                            activeDot={{
                              r: 5,
                              fill: "#fff",
                              stroke: "#f26522",
                              strokeWidth: 2,
                            }}
                          />
                          <Tooltip content={<CustomTooltip />} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-8 mb-8">
                <div className="bg-[#1c1c1c] p-6 rounded-3xl border border-white/5 flex flex-col items-center shadow-inner">
                  <div className="flex justify-between w-full items-center mb-6">
                    <span className="text-xs font-black text-gray-500 uppercase tracking-widest">
                      Portfolio Application
                    </span>
                    <span className="text-[10px] bg-[#2a2a2a] px-2 py-1 rounded-md flex items-center gap-1 text-gray-400 font-bold">
                      Realized <ChevronDown size={10} />
                    </span>
                  </div>
                  <div className="h-40 w-full relative flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[{ v: 60 }, { v: 40 }]}
                          innerRadius={50}
                          outerRadius={65}
                          dataKey="v"
                          startAngle={90}
                          endAngle={-270}
                          paddingAngle={0}
                        >
                          <Cell fill="#f26522" stroke="none" />
                          <Cell fill="#ea580c" stroke="none" />
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute text-center">
                      <p className="text-gray-500 text-[9px] uppercase font-black">
                        Total
                      </p>
                      <p className="text-xl font-black tracking-tighter">
                        $150,000
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-6">
                    <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-tighter">
                      <div className="w-2 h-2 rounded-sm bg-[#f26522]" /> NFT
                      60%{" "}
                      <span className="text-gray-600 font-normal ml-1">
                        $90k
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-tighter">
                      <div className="w-2 h-2 rounded-sm bg-[#ea580c]" />{" "}
                      Fungible 40%{" "}
                      <span className="text-gray-600 font-normal ml-1">
                        $90k
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#1c1c1c] p-6 rounded-3xl border border-white/5 flex flex-col items-center shadow-inner">
                  <p className="text-xs font-black text-gray-500 uppercase tracking-widest self-start mb-6">
                    Token Balance
                  </p>
                  <div className="h-32 w-full relative flex items-center justify-center overflow-hidden">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={tokenData}
                          innerRadius={60}
                          outerRadius={85}
                          dataKey="value"
                          startAngle={180}
                          endAngle={0}
                          paddingAngle={0}
                          cx="50%"
                          cy="100%"
                        >
                          {tokenData.map((e, i) => (
                            <Cell key={i} fill={e.color} stroke="none" />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute bottom-2 text-center">
                      <p className="text-gray-500 text-[9px] uppercase font-black">
                        Total
                      </p>
                      <p className="text-xl font-black tracking-tighter">
                        $15,250
                      </p>
                    </div>
                  </div>
                  <div className="w-full space-y-2 mt-4">
                    {tokenData.map((token, i) => (
                      <div
                        key={i}
                        className="flex justify-between items-center text-[10px] text-gray-500 font-bold uppercase tracking-tighter"
                      >
                        <span className="flex items-center gap-2">
                          <div
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: token.color }}
                          />{" "}
                          {token.name}
                        </span>
                        <span className="text-white font-black">
                          {token.value}%{" "}
                          <span className="text-gray-600 font-normal ml-1">
                            $6.100
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-[#1c1c1c] rounded-3xl p-8 border border-white/5 mb-8 shadow-inner">
                <h3 className="text-xs font-black text-center text-gray-500 mb-8 uppercase tracking-[0.3em]">
                  Portfolio Application
                </h3>
                <table className="w-full text-left text-sm">
                  <thead className="text-gray-600 text-[10px] uppercase border-b border-white/5 font-black tracking-widest">
                    <tr>
                      <th className="pb-5">Asset</th>
                      <th className="pb-5">Purchase</th>
                      <th className="pb-5">Current</th>
                      <th className="pb-5 text-right">ROI (%)</th>
                      <th className="pb-5 text-right">24H Change</th>
                    </tr>
                  </thead>
                  <tbody className="text-white font-black">
                    {assetRows.map((row, i) => (
                      <tr
                        key={i}
                        className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-all"
                      >
                        <td className="py-5 text-[13px]">{row.name}</td>
                        <td className="py-5 text-[13px] text-gray-400">
                          {row.price}
                        </td>
                        <td className="py-5 text-[13px] text-gray-400">
                          {row.current}
                        </td>
                        <td
                          className={cn(
                            "py-5 text-right text-[13px]",
                            row.pos ? "text-green-500" : "text-red-500"
                          )}
                        >
                          {row.roi}
                        </td>
                        <td className="py-5 text-right text-[13px] text-green-500">
                          +5%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-[#1c1c1c] rounded-3xl p-8 border border-white/5 shadow-inner">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-sm font-black text-gray-500 uppercase tracking-widest">
                    Estimated Future Plant
                  </h3>
                  <div className="flex items-center gap-3 bg-[#2a2a2a] px-4 py-2 rounded-xl">
                    <Calendar size={14} className="text-gray-400" />
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">
                      11 Nov - 11 Dec 2026{" "}
                      <ChevronDown size={12} className="inline ml-1" />
                    </span>
                  </div>
                </div>
                <div className="space-y-10 relative border-l border-white/5 ml-3 pl-8">
                  {futurePlan.map((plan, i) => (
                    <div key={i} className="relative group">
                      <div
                        className={cn(
                          "absolute -left-[37px] top-1 w-2.5 h-2.5 rounded-full border-2 border-[#1c1c1c] transition-all",
                          i === 0
                            ? "bg-[#f26522] scale-125 shadow-[0_0_10px_rgba(242,101,34,0.5)]"
                            : "bg-gray-700"
                        )}
                      />
                      <p className="text-[10px] text-gray-500 mb-2 font-black uppercase tracking-widest group-hover:text-gray-300 transition-colors">
                        {plan.time}
                      </p>
                      <p className="text-sm font-black text-white">
                        {plan.title}
                      </p>
                      <p className="text-xs text-gray-500 italic mt-2 leading-relaxed">
                        {plan.desc}
                      </p>
                      <div className="absolute right-0 top-1 text-[10px] text-gray-700 font-black">
                        11:23
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TransactionItem = ({ date, title, amount, time, icon }: any) => (
  <div className="group">
    {date && (
      <p className="text-[10px] text-gray-500 font-black mb-6 uppercase tracking-[0.2em]">
        {date}
      </p>
    )}
    <div className="flex justify-between items-center py-2 border-b border-white/5 group-last:border-0 group-hover:bg-white/[0.01] transition-all rounded-xl px-2 -mx-2">
      <div className="flex items-center gap-5">
        <div className="w-11 h-11 bg-[#1c1c1c] rounded-2xl flex items-center justify-center text-gray-400 border border-white/5 shadow-inner">
          {icon}
        </div>
        <div>
          <p className="text-xs font-black text-gray-200 tracking-tight">
            {title}
          </p>
          <p className="text-[10px] text-gray-600 mt-1 font-bold underline underline-offset-4 decoration-gray-800 tracking-widest">
            {time}
          </p>
        </div>
      </div>
      <p
        className={`text-sm font-black ${
          amount.startsWith("-") ? "text-gray-500" : "text-white"
        } tracking-tighter`}
      >
        {amount}
      </p>
    </div>
  </div>
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white px-4 py-1.5 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative border-none">
        <p className="text-black text-[11px] font-black tracking-tighter">
          ${payload[0].value.toLocaleString()}
        </p>
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[5px] border-t-white"></div>
      </div>
    );
  }
  return null;
};

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}
