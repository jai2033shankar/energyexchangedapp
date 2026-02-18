// Mock data for the Energy Exchange platform

export const energyProductionData = [
  { time: "00:00", solar: 0, wind: 12, battery: 5, consumption: 8 },
  { time: "02:00", solar: 0, wind: 15, battery: 3, consumption: 6 },
  { time: "04:00", solar: 0, wind: 18, battery: 2, consumption: 5 },
  { time: "06:00", solar: 5, wind: 14, battery: 4, consumption: 10 },
  { time: "08:00", solar: 25, wind: 10, battery: 8, consumption: 22 },
  { time: "10:00", solar: 45, wind: 8, battery: 12, consumption: 30 },
  { time: "12:00", solar: 55, wind: 6, battery: 15, consumption: 35 },
  { time: "14:00", solar: 50, wind: 9, battery: 18, consumption: 32 },
  { time: "16:00", solar: 35, wind: 12, battery: 20, consumption: 38 },
  { time: "18:00", solar: 15, wind: 16, battery: 22, consumption: 42 },
  { time: "20:00", solar: 2, wind: 20, battery: 18, consumption: 36 },
  { time: "22:00", solar: 0, wind: 17, battery: 10, consumption: 15 },
];

export const marketPriceData = [
  { time: "00:00", price: 0.12, volume: 450 },
  { time: "02:00", price: 0.10, volume: 320 },
  { time: "04:00", price: 0.09, volume: 280 },
  { time: "06:00", price: 0.11, volume: 520 },
  { time: "08:00", price: 0.15, volume: 890 },
  { time: "10:00", price: 0.14, volume: 1200 },
  { time: "12:00", price: 0.13, volume: 1500 },
  { time: "14:00", price: 0.16, volume: 1100 },
  { time: "16:00", price: 0.19, volume: 1800 },
  { time: "18:00", price: 0.22, volume: 2200 },
  { time: "20:00", price: 0.18, volume: 1600 },
  { time: "22:00", price: 0.14, volume: 800 },
];

export const orderBookData = {
  bids: [
    { price: 0.145, amount: 120, total: 17.4 },
    { price: 0.143, amount: 250, total: 35.75 },
    { price: 0.140, amount: 180, total: 25.2 },
    { price: 0.138, amount: 340, total: 46.92 },
    { price: 0.135, amount: 200, total: 27.0 },
    { price: 0.132, amount: 450, total: 59.4 },
    { price: 0.130, amount: 380, total: 49.4 },
  ],
  asks: [
    { price: 0.148, amount: 90, total: 13.32 },
    { price: 0.150, amount: 200, total: 30.0 },
    { price: 0.153, amount: 150, total: 22.95 },
    { price: 0.155, amount: 280, total: 43.4 },
    { price: 0.158, amount: 320, total: 50.56 },
    { price: 0.160, amount: 190, total: 30.4 },
    { price: 0.165, amount: 400, total: 66.0 },
  ],
};

export const recentTrades = [
  { id: "TX-8847", type: "sell", amount: 45, price: 0.148, time: "14:32:15", from: "0x7a3F...e2B1", to: "0x9cD4...f8A3", source: "Solar" },
  { id: "TX-8846", type: "buy", amount: 120, price: 0.145, time: "14:31:02", from: "0x3bE2...d1C7", to: "0x5fA8...b4D2", source: "Wind" },
  { id: "TX-8845", type: "sell", amount: 80, price: 0.150, time: "14:29:48", from: "0x1dF6...a9E5", to: "0x8cB3...e7F1", source: "Solar" },
  { id: "TX-8844", type: "buy", amount: 200, price: 0.142, time: "14:28:33", from: "0x6aE9...c3D8", to: "0x2bF7...d5A4", source: "Battery" },
  { id: "TX-8843", type: "sell", amount: 65, price: 0.147, time: "14:27:19", from: "0x4cD1...f2B6", to: "0x7eA5...a8C9", source: "Wind" },
];

export const carbonData = [
  { month: "Jan", emissions: 2.4, offsets: 1.8, net: 0.6 },
  { month: "Feb", emissions: 2.1, offsets: 2.0, net: 0.1 },
  { month: "Mar", emissions: 1.8, offsets: 2.2, net: -0.4 },
  { month: "Apr", emissions: 1.5, offsets: 2.5, net: -1.0 },
  { month: "May", emissions: 1.2, offsets: 2.8, net: -1.6 },
  { month: "Jun", emissions: 1.0, offsets: 3.2, net: -2.2 },
];

export const derAssets = [
  { id: "DER-001", name: "Rooftop Solar Array", type: "Solar", capacity: "5.2 kW", status: "active", efficiency: 94, output: "3.8 kW" },
  { id: "DER-002", name: "Tesla Powerwall", type: "Battery", capacity: "13.5 kWh", status: "active", efficiency: 89, output: "6.2 kWh" },
  { id: "DER-003", name: "EV Charger V2G", type: "EV", capacity: "7.4 kW", status: "charging", efficiency: 92, output: "0 kW" },
  { id: "DER-004", name: "Wind Turbine", type: "Wind", capacity: "3.0 kW", status: "active", efficiency: 78, output: "1.8 kW" },
];

export const gridLoadData = [
  { time: "00:00", load: 45, capacity: 100, renewable: 30, forecast: 48 },
  { time: "04:00", load: 35, capacity: 100, renewable: 25, forecast: 38 },
  { time: "08:00", load: 72, capacity: 100, renewable: 45, forecast: 70 },
  { time: "12:00", load: 85, capacity: 100, renewable: 60, forecast: 82 },
  { time: "16:00", load: 92, capacity: 100, renewable: 50, forecast: 90 },
  { time: "20:00", load: 78, capacity: 100, renewable: 35, forecast: 75 },
];

export const portfolioData = [
  { asset: "Solar Futures", allocation: 35, value: 12400, pnl: 8.2 },
  { asset: "Wind Credits", allocation: 25, value: 8900, pnl: -2.1 },
  { asset: "Carbon Offsets", allocation: 20, value: 7100, pnl: 15.4 },
  { asset: "Battery Storage", allocation: 12, value: 4300, pnl: 3.7 },
  { asset: "REC Tokens", allocation: 8, value: 2800, pnl: 6.9 },
];
