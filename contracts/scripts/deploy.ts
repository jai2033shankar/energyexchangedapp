import { ethers } from "hardhat";

async function main() {
    console.log("🚀 Deploying Energy Exchange DeFi Platform Contracts...\n");

    // Get deployer account
    const [deployer] = await ethers.getSigners();
    console.log("Deploying contracts with account:", deployer.address);
    console.log("Account balance:", (await ethers.provider.getBalance(deployer.address)).toString(), "\n");

    // Deploy EnergyMarket
    console.log("📊 Deploying EnergyMarket...");
    const gridBuyPrice = ethers.parseEther("0.05"); // 0.05 ETH per kWh
    const gridSellPrice = ethers.parseEther("0.15"); // 0.15 ETH per kWh
    const tradingFeePercent = 50; // 0.5%

    const EnergyMarket = await ethers.getContractFactory("EnergyMarket");
    const energyMarket = await EnergyMarket.deploy(gridBuyPrice, gridSellPrice, tradingFeePercent);
    await energyMarket.waitForDeployment();
    const energyMarketAddress = await energyMarket.getAddress();
    console.log("✅ EnergyMarket deployed to:", energyMarketAddress, "\n");

    // Deploy DERRegistry
    console.log("🔋 Deploying DERRegistry...");
    const DERRegistry = await ethers.getContractFactory("DERRegistry");
    const derRegistry = await DERRegistry.deploy();
    await derRegistry.waitForDeployment();
    const derRegistryAddress = await derRegistry.getAddress();
    console.log("✅ DERRegistry deployed to:", derRegistryAddress, "\n");

    // Deploy CarbonCredits
    console.log("🌱 Deploying CarbonCredits...");
    const CarbonCredits = await ethers.getContractFactory("CarbonCredits");
    const carbonCredits = await CarbonCredits.deploy();
    await carbonCredits.waitForDeployment();
    const carbonCreditsAddress = await carbonCredits.getAddress();
    console.log("✅ CarbonCredits deployed to:", carbonCreditsAddress, "\n");

    // Deploy TradeTraceability
    console.log("🔍 Deploying TradeTraceability...");
    const TradeTraceability = await ethers.getContractFactory("TradeTraceability");
    const tradeTraceability = await TradeTraceability.deploy();
    await tradeTraceability.waitForDeployment();
    const tradeTraceabilityAddress = await tradeTraceability.getAddress();
    console.log("✅ TradeTraceability deployed to:", tradeTraceabilityAddress, "\n");

    // Deploy GovernanceToken
    console.log("🗳️  Deploying GovernanceToken...");
    const GovernanceToken = await ethers.getContractFactory("GovernanceToken");
    const governanceToken = await GovernanceToken.deploy();
    await governanceToken.waitForDeployment();
    const governanceTokenAddress = await governanceToken.getAddress();
    console.log("✅ GovernanceToken deployed to:", governanceTokenAddress, "\n");

    // Deploy Governance
    console.log("⚖️  Deploying Governance...");
    const Governance = await ethers.getContractFactory("Governance");
    const governance = await Governance.deploy(governanceTokenAddress);
    await governance.waitForDeployment();
    const governanceAddress = await governance.getAddress();
    console.log("✅ Governance deployed to:", governanceAddress, "\n");

    // Grant roles
    console.log("🔐 Setting up roles...");

    // Grant RECORDER_ROLE to EnergyMarket on TradeTraceability
    const RECORDER_ROLE = ethers.keccak256(ethers.toUtf8Bytes("RECORDER_ROLE"));
    await tradeTraceability.grantRole(RECORDER_ROLE, energyMarketAddress);
    console.log("✅ Granted RECORDER_ROLE to EnergyMarket on TradeTraceability");

    // Grant VERIFIER_ROLE to deployer on CarbonCredits
    const VERIFIER_ROLE = ethers.keccak256(ethers.toUtf8Bytes("VERIFIER_ROLE"));
    await carbonCredits.grantRole(VERIFIER_ROLE, deployer.address);
    console.log("✅ Granted VERIFIER_ROLE to deployer on CarbonCredits");

    // Grant MINTER_ROLE to deployer on CarbonCredits
    const MINTER_ROLE = ethers.keccak256(ethers.toUtf8Bytes("MINTER_ROLE"));
    await carbonCredits.grantRole(MINTER_ROLE, deployer.address);
    console.log("✅ Granted MINTER_ROLE to deployer on CarbonCredits\n");

    // Save deployment addresses
    console.log("📝 Deployment Summary:");
    console.log("=".repeat(60));
    console.log("EnergyMarket:", energyMarketAddress);
    console.log("DERRegistry:", derRegistryAddress);
    console.log("CarbonCredits:", carbonCreditsAddress);
    console.log("TradeTraceability:", tradeTraceabilityAddress);
    console.log("GovernanceToken:", governanceTokenAddress);
    console.log("Governance:", governanceAddress);
    console.log("=".repeat(60));

    console.log("\n💡 Add these addresses to your .env file:");
    console.log(`ENERGY_MARKET_ADDRESS=${energyMarketAddress}`);
    console.log(`DER_REGISTRY_ADDRESS=${derRegistryAddress}`);
    console.log(`CARBON_CREDITS_ADDRESS=${carbonCreditsAddress}`);
    console.log(`TRADE_TRACEABILITY_ADDRESS=${tradeTraceabilityAddress}`);
    console.log(`GOVERNANCE_TOKEN_ADDRESS=${governanceTokenAddress}`);
    console.log(`GOVERNANCE_ADDRESS=${governanceAddress}`);

    console.log("\n✨ Deployment complete!");
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
