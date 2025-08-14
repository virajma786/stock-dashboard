 Stock Market Dashboard

A beginner-friendly stock market dashboard web application built with Node.js, Express, and Chart.js.  
It displays a scrollable list of companies on the left and a dynamic stock price chart on the right when a company is selected.  
This project was created as part of the JarNox Full Stack Development Task.

---

Features
- Left Panel: Scrollable list of 10 companies (hardcoded for simplicity)
- Main Panel: Chart area displaying stock price data for the selected company
- Mock Dataset: Predefined stock price history (no external API or database)
- Responsive UI: Simple HTML + CSS layout
- REST API:
  - /companies - returns company list
  - /stock/:symbol - returns stock price history

---

Tech Stack
- Backend: Node.js, Express
- Frontend: HTML, CSS, Vanilla JavaScript
- Charts: Chart.js
- Other: CORS for API access, Express static file serving

---

 How to Run Locally
```bash
git clone <your-repo-link>
cd stock-dashboard
npm install
node server.js
