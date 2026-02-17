# Energy Exchange DeFi Platform

A state-of-the-art blockchain-based energy trading platform enabling peer-to-peer energy exchange, carbon tracking, automated market mechanisms, and comprehensive dashboards for multiple user personas.

## 🌟 Key Features

- **Blockchain-Based Trading**: Secure, transparent energy trading using Ethereum-compatible smart contracts
- **Multiple User Personas**: Dedicated dashboards for Prosumers, Consumers, Producers, Grid Operators, Regulators, and Traders
- **Carbon Tracking**: Real-time carbon emissions monitoring and offset mechanisms
- **DER Management**: Register and manage Distributed Energy Resources (solar, batteries, EVs)
- **Automated Market Maker**: Efficient price discovery and order matching
- **Scenario Modeling**: What-if analysis for energy decisions
- **End-to-End Traceability**: Complete provenance tracking from production to consumption
- **Anomaly Detection**: AI-powered detection of unusual trading patterns
- **Scalable Architecture**: Designed to handle billions of users

## 🏗️ Architecture

### Technology Stack

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL (production) / SQLite (development)
- **Blockchain**: Hardhat (local dev) / Polygon (production)
- **Real-time**: WebSocket for live market updates
- **AI/ML**: TensorFlow.js for forecasting and anomaly detection

### Project Structure

```
energy-exchange-defi/
├── contracts/           # Smart contracts (Solidity)
├── backend/            # Node.js backend API
├── frontend/           # React frontend application
├── docs/               # Documentation
└── docker-compose.yml  # Docker configuration
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+ (or use SQLite for quick demo)
- MetaMask browser extension
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd energyexchangedapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start PostgreSQL** (or skip if using SQLite)
   ```bash
   docker-compose up -d postgres
   ```

5. **Build and deploy smart contracts**
   ```bash
   npm run build:contracts
   npm run dev:blockchain  # In a separate terminal
   npm run deploy:local    # In another terminal
   ```

6. **Run database migrations**
   ```bash
   cd backend
   npm run migrate
   npm run seed  # Load demo data
   ```

7. **Start the application**
   ```bash
   # From project root
   npm run dev
   ```

   This starts:
   - Blockchain node: http://localhost:8545
   - Backend API: http://localhost:3001
   - Frontend: http://localhost:5173

### Quick Demo Setup

For a quick demo without PostgreSQL:

```bash
# Use SQLite by editing .env
DB_TYPE=sqlite
DB_PATH=./energy_exchange.db

# Then run
npm run setup
npm run dev
```

## 👥 User Personas

### 1. Prosumer
Energy producers and consumers who can both buy and sell energy.

**Key Features:**
- Energy production/consumption dashboard
- Real-time trading interface
- DER management (solar panels, batteries, EVs)
- Carbon footprint tracking
- Revenue analytics

### 2. Consumer
Energy buyers looking for cost-effective and clean energy.

**Key Features:**
- Energy consumption analytics
- Marketplace for buying energy
- Cost optimization recommendations
- Carbon impact visualization
- Billing history

### 3. Producer
Large-scale energy producers (power plants, renewable farms).

**Key Features:**
- Production capacity management
- Wholesale trading interface
- Grid integration status
- Revenue forecasting
- Asset performance monitoring

### 4. Grid Operator
Manages grid infrastructure and ensures stability.

**Key Features:**
- Real-time grid status
- Load balancing controls
- Congestion management
- Outage management
- Capacity planning

### 5. Regulator
Oversees market compliance and fairness.

**Key Features:**
- Market surveillance
- Compliance monitoring
- Audit trail viewer
- Regulatory reporting
- Policy enforcement

### 6. Trader
Professional energy traders managing portfolios.

**Key Features:**
- Advanced trading terminal
- Portfolio management
- Risk analytics
- Algorithmic trading
- Market depth visualization

## 🎮 Demo Scenarios

### Scenario 1: Prosumer Energy Trading

1. Connect MetaMask wallet
2. Register as Prosumer
3. Add a solar panel (5kW) in DER Management
4. Create sell order: 10 kWh @ $0.15/kWh
5. Switch to Consumer account
6. Purchase energy from marketplace
7. View trade on blockchain
8. Check traceability dashboard

### Scenario 2: Carbon Tracking

1. Login as Prosumer
2. Navigate to Carbon Footprint
3. View emissions based on energy mix
4. Run scenario: "Add 2kW battery storage"
5. Compare carbon impact

### Scenario 3: Grid Operator Load Balancing

1. Login as Grid Operator
2. View real-time grid topology
3. Simulate high demand
4. Activate demand response
5. Monitor congestion alerts

## 🧪 Testing

```bash
# Run all tests
npm test

# Test smart contracts
npm run test:contracts

# Test backend
npm run test:backend

# Test frontend
npm run test:frontend

# Run with coverage
npm run test:coverage
```

## 📊 Smart Contracts

### EnergyMarket.sol
Core marketplace for energy trading with automated market maker.

### DERRegistry.sol
Registration and management of Distributed Energy Resources.

### CarbonCredits.sol
Carbon credit tokenization and trading (ERC-20).

### TradeTraceability.sol
Immutable trade history and provenance tracking.

### Governance.sol
DAO governance for platform parameters.

## 🔐 Security

- JWT authentication with wallet signature verification
- Role-based access control (RBAC)
- Smart contract access controls
- Rate limiting on API endpoints
- SQL injection prevention
- XSS protection
- CORS configuration

## 📈 Scalability

- Microservices architecture
- Database connection pooling
- Redis caching layer
- WebSocket for real-time updates
- Layer 2 blockchain (Polygon) for production
- CDN for static assets
- Horizontal scaling support

## 🌍 Compliance

- IEC 62325 (energy market communications)
- ENTSO-E guidelines
- FERC regulations (US markets)
- GDPR compliance
- KYC/AML integration points

## 📚 Documentation

- [API Documentation](docs/API.md)
- [Architecture Overview](docs/ARCHITECTURE.md)
- [User Guides](docs/USER_GUIDES/)
- [Smart Contract Documentation](contracts/README.md)

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues and questions:
- Create an issue on GitHub
- Check documentation in `/docs`
- Review demo scenarios above

## 🚀 Deployment

### Production Deployment

1. Set up PostgreSQL database
2. Configure environment variables for production
3. Deploy smart contracts to Polygon
4. Build frontend: `npm run build:frontend`
5. Deploy backend to cloud service (AWS, GCP, Azure)
6. Configure CDN for frontend assets
7. Set up monitoring and logging

### Docker Deployment

```bash
docker-compose up -d
```

This starts all services including PostgreSQL, Redis, and the application.

---

**Built with ❤️ for a sustainable energy future**
