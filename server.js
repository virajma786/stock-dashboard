const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static('public'));

// Mock company list
const companies = [
    { name: "Reliance Industries", symbol: "RELIANCE" },
    { name: "Tata Consultancy Services", symbol: "TCS" },
    { name: "Infosys", symbol: "INFY" },
    { name: "HDFC Bank", symbol: "HDFCBANK" },
    { name: "ICICI Bank", symbol: "ICICIBANK" },
    { name: "State Bank of India", symbol: "SBIN" },
    { name: "Bharti Airtel", symbol: "AIRTEL" },
    { name: "Wipro", symbol: "WIPRO" },
    { name: "Hindustan Unilever", symbol: "HUL" },
    { name: "Asian Paints", symbol: "ASIANPAINT" }
];

// Mock stock data
const stockData = [
    { date: "2025-08-10", price: 2450.0 },
    { date: "2025-08-11", price: 2465.5 },
    { date: "2025-08-12", price: 2478.0 },
    { date: "2025-08-13", price: 2490.0 }
];

// Get companies
app.get('/companies', (req, res) => {
    res.json(companies);
});

// Get stock data by symbol
app.get('/stock/:symbol', (req, res) => {
    res.json(stockData);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
