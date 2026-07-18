<div align="center">
  <h1>🍱 Bento AI Copilot</h1>
  <p><strong>Your Ultimate AI-Powered Sports Prediction Market Assistant</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Groq-f55036?style=for-the-badge&logo=groq&logoColor=white" alt="Groq" />
    <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
    <img src="https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge" alt="MIT License" />
  </p>
</div>

---

## 📖 Project Overview

**Bento AI Copilot** is a state-of-the-art AI-powered assistant designed specifically for prediction markets. Built on top of the **Bento SDK**, it automatically scans live sports markets and leverages lightning-fast **Groq LLMs (Llama 3.1 8B Instant)** to perform real-time, objective analysis. 

The application surfaces structured AI insights, intelligent risk analysis, expected value, and actionable recommendations through a sleek, glassmorphic React dashboard—acting as your very own hedge fund analyst.

---

## ✨ Features

- **🚀 Real-Time Market Scanning**: Periodically scans active sports prediction markets directly from the Bento SDK.
- **🧠 Groq AI Integration**: Uses Llama 3.1 for lightning-fast analysis, delivering high-quality intelligence.
- **📊 Objective Scoring & EV**: Calculates confidence scores, risk levels (Low/Medium/High), and Expected Value (EV).
- **📝 Structured Actionable Insights**: Provides precise recommendations (*Strong Buy, Buy, Hold, Avoid*) and detailed reasoning.
- **💾 Optimized In-Memory Caching**: Implements smart caching mechanisms to prevent unnecessary LLM API calls and avoid rate limits.
- **🎨 Premium UI/UX**: A modern, interactive React dashboard built with Tailwind CSS, featuring glassmorphism and micro-animations.

---

## 🚀 Demo

> [!NOTE]
> **Live Demo URL:** [https://your-deployment-link.com](#) *(Coming Soon)*

Check out the live demo to experience the lightning-fast prediction market analysis in real time!

---

## 📸 Screenshots

| Dashboard Overview | Market Analysis Expansion |
| :---: | :---: |
| <img src="https://placehold.co/600x400/1e1e1e/white?text=Dashboard+Overview+Screenshot" alt="Dashboard Overview" width="100%"> | <img src="https://placehold.co/600x400/1e1e1e/white?text=Market+Analysis+Screenshot" alt="Market Analysis" width="100%"> |
| *Discover top-ranked prediction opportunities.* | *Deep dive into the AI's reasoning and risk assessment.* |

---

## 🛠️ Tech Stack

### **Frontend**
- **React**: Modern component-based UI
- **Vite**: Ultra-fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Axios**: Promise-based HTTP client
- **Lucide React**: Beautiful, consistent icons

### **Backend**
- **Node.js**: Asynchronous event-driven JavaScript runtime
- **Express.js**: Fast, unopinionated web framework
- **Bento SDK**: Official SDK for fetching on-chain sports markets
- **Groq API**: High-speed LLM inference provider (Llama 3.1 8B Instant)
- **Dotenv**: Environment variable management

---

## 📐 Project Architecture

```mermaid
graph TD
    A[Bento SDK] -->|Fetches Live Sports Markets| B(Background Scanner)
    B -->|Sends Market Data| C{Groq API}
    C -->|Llama 3.1 8B Instant| D[Structured JSON Output]
    D -->|Evaluation & Scoring| E[(In-Memory Cache)]
    E -->|Serves Analyzed Markets| F[Express REST API]
    F -->|Consume Endpoints| G([React Dashboard])
    
    style A fill:#4f46e5,stroke:#fff,stroke-width:2px,color:#fff
    style C fill:#f55036,stroke:#fff,stroke-width:2px,color:#fff
    style G fill:#0ea5e9,stroke:#fff,stroke-width:2px,color:#fff
```

---

## 📁 Project Folder Structure

```text
Bento-AI-Copilot/
├── backend/
│   ├── config/          # Configurations (BentoClient setup)
│   ├── controllers/     # Route handlers and API logic
│   ├── middlewares/     # Custom error handling
│   ├── routes/          # Express API route definitions
│   ├── services/        # Core business logic (Scanner, Reasoning, Bento)
│   ├── utils/           # Helper functions & Loggers
│   ├── index.js         # Entry point for backend server
│   └── package.json
├── frontend/
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── api/         # Axios instance and API calls
│   │   ├── components/  # Reusable UI components (OpportunityCard, Navigation)
│   │   ├── pages/       # Route-level components (Discover, Home, Portfolio)
│   │   ├── utils/       # Frontend utilities (cn utility for Tailwind)
│   │   ├── App.jsx      # Main application routing
│   │   └── main.jsx     # React DOM entry
│   ├── vite.config.js   # Vite configuration
│   └── package.json
├── .gitignore
└── README.md
```

---

## ⚙️ Installation Guide

Follow these steps to set up the project locally on your machine.

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
- A free Groq API key ([Get one here](https://console.groq.com/))

### 1. Clone the Repository
```bash
git clone https://github.com/Suprakash-Dhar-PW/Bento-AI-Copilot.git
cd Bento-AI-Copilot
```

### 2. Setup the Backend
```bash
cd backend
npm install
```

### 3. Setup the Frontend
```bash
cd ../frontend
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the `/backend` directory and add the following configuration:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Bento SDK & External APIs
BENTO_URL=https://internal-server.bento.fun
BENTO_BUILDER_API_KEY=your_bento_api_key_here
PARLAY_TOURNMENT_URL=https://bento-fun-tournaments-backend-3nku.onrender.com

# Groq LLM API Settings
GROQ_API_KEY=gsk_your_groq_api_key_here
GROQ_MODEL=llama-3.1-8b-instant

# Scanner Tuning
MAX_MARKETS=15
SCAN_DELAY_MS=2500
CACHE_DURATION=3600000
MIN_VOLUME=100
MAX_AI_RETRIES=2

# Security
JWT_SECRET=your_super_secret_jwt_key
JWT_REFRESH_SECRET=your_super_secret_refresh_key
```

---

## 🏃‍♂️ Running the Application

To run the application locally, you will need two separate terminal windows.

### Start the Backend Server
```bash
cd backend
npm run dev
```
*The backend server will start on `http://localhost:5000` and automatically initiate a background scan.*

### Start the Frontend Application
```bash
cd frontend
npm run dev
```
*The React application will be available at `http://localhost:5173`.*

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/markets` | Fetches raw, active sports markets directly from Bento SDK. |
| `GET` | `/api/opportunities` | Retrieves AI-analyzed and ranked market opportunities. |
| `POST` | `/api/opportunities/scan` | Manually triggers a background scan of new markets. |
| `GET` | `/api/scanner/report` | Returns the aggregated daily AI insight report. |
| `GET` | `/api/health` | Returns backend server health and uptime status. |
| `POST` | `/api/chat` | Interacts with the AI Copilot for conversational market inquiries. |

---

## 🤖 AI Workflow Explanation

The true power of **Bento AI Copilot** lies in its automated intelligence pipeline:

1. **Ingestion**: The `BentoService` fetches all live markets and filters them strictly for active sports prediction markets that meet the `MIN_VOLUME` threshold.
2. **Sanitization**: The `ScannerService` cross-checks the markets against a known blacklist of keywords (e.g., test, demo) to ensure only valid data is sent to the LLM.
3. **Inference**: The `ReasoningService` feeds the sanitized market data into a highly optimized prompt directed at **Groq's Llama 3.1 model**.
4. **Enforcement**: Groq is instructed to return **strict JSON**. We safely parse the result, ensuring consistent formatting.
5. **Caching**: Results are cached in memory using a Map for `CACHE_DURATION` to ensure snappy UI loading times and to protect against API rate limits.

---

## 📦 Bento SDK Usage

This project utilizes the `bento-client` SDK to seamlessly interface with decentralized prediction markets. The setup handles authentication and environment targeting internally:

```javascript
// backend/config/bentoClient.js
const { BentoClient } = require('@bento-client/sdk');

const bentoClient = new BentoClient({
  baseUrl: process.env.BENTO_URL,
  apiKey: process.env.BENTO_BUILDER_API_KEY,
});

module.exports = bentoClient;
```

---

## 📄 Example AI Response

When the frontend queries `/api/opportunities`, it receives structured, ready-to-render JSON data generated by the LLM:

```json
{
  "duelId": "8d29d1a294d14a2cf8b5e9b5",
  "question": "Will France win the match against England?",
  "sport": "Football",
  "score": 85,
  "confidence": 90,
  "risk": "Low",
  "expectedValue": "High",
  "recommendation": "Strong Buy",
  "summary": "France's recent form and key player availability suggest a highly probable victory.",
  "reasons": [
    "France is undefeated in their last 5 international matches.",
    "England's starting goalkeeper is ruled out due to injury.",
    "Historical H2H significantly favors France in knockout stages."
  ],
  "lastScanned": "2026-07-18T12:24:05.114Z"
}
```

---

## 🔮 Future Improvements

- [ ] **WebSockets Integration**: Replace polling with Socket.io for real-time odds updates.
- [ ] **Automated Betting Execution**: Allow the copilot to automatically place micro-bets on "Strong Buy" recommendations.
- [ ] **User Accounts & Portfolios**: Implement a database (PostgreSQL/MongoDB) to track individual user portfolios and historical bet performance.
- [ ] **Advanced Analytics**: Introduce charts (via Chart.js or Recharts) plotting historical market volume trends.

---

## 🤝 Contributing Guidelines

Contributions are always welcome! If you'd like to improve Bento AI Copilot:

1. Fork the repository.
2. Create a new branch: `git checkout -b feature/amazing-feature`.
3. Commit your changes: `git commit -m 'Add some amazing feature'`.
4. Push to the branch: `git push origin feature/amazing-feature`.
5. Open a Pull Request.

> [!TIP]
> Ensure that your code passes linting and includes appropriate comments for new AI workflows!

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👨‍💻 Author

**Suprakash Dhar** 
*Software Engineer & AI Architect*

- GitHub: [@Suprakash-Dhar-PW](https://github.com/Suprakash-Dhar-PW)
- Portfolio: [Your Portfolio Link](#)

---

## 🌟 Support the Project

If you found this project helpful, interesting, or if you are using it to learn about AI application architecture and prediction markets, please **consider starring the repository!** ⭐

Your support helps keep open-source projects alive and thriving! 🚀
