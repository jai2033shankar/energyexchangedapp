import User, { UserRole } from '../models/User';
import { sequelize } from '../config/database';
import logger from '../utils/logger';
import bcrypt from 'bcryptjs';

// Realistic user data
const users = [
    // Prosumers
    { name: 'Sarah Johnson', email: 'sarah.johnson@email.com', walletAddress: '0x1234567890123456789012345678901234567890', role: UserRole.PROSUMER, password: 'demo123' },
    { name: 'Michael Chen', email: 'michael.chen@email.com', walletAddress: '0x2345678901234567890123456789012345678901', role: UserRole.PROSUMER, password: 'demo123' },
    { name: 'Emily Rodriguez', email: 'emily.rodriguez@email.com', walletAddress: '0x3456789012345678901234567890123456789012', role: UserRole.PROSUMER, password: 'demo123' },
    { name: 'David Kim', email: 'david.kim@email.com', walletAddress: '0x4567890123456789012345678901234567890123', role: UserRole.PROSUMER, password: 'demo123' },
    { name: 'Jessica Martinez', email: 'jessica.martinez@email.com', walletAddress: '0x5678901234567890123456789012345678901234', role: UserRole.PROSUMER, password: 'demo123' },

    // Consumers
    { name: 'Robert Taylor', email: 'robert.taylor@email.com', walletAddress: '0x6789012345678901234567890123456789012345', role: UserRole.CONSUMER, password: 'demo123' },
    { name: 'Amanda White', email: 'amanda.white@email.com', walletAddress: '0x7890123456789012345678901234567890123456', role: UserRole.CONSUMER, password: 'demo123' },
    { name: 'James Brown', email: 'james.brown@email.com', walletAddress: '0x8901234567890123456789012345678901234567', role: UserRole.CONSUMER, password: 'demo123' },
    { name: 'Lisa Anderson', email: 'lisa.anderson@email.com', walletAddress: '0x9012345678901234567890123456789012345678', role: UserRole.CONSUMER, password: 'demo123' },
    { name: 'Christopher Lee', email: 'christopher.lee@email.com', walletAddress: '0x0123456789012345678901234567890123456789', role: UserRole.CONSUMER, password: 'demo123' },

    // Producers
    { name: 'GreenPower Energy LLC', email: 'contact@greenpower.com', walletAddress: '0x1111111111111111111111111111111111111111', role: UserRole.PRODUCER, password: 'demo123' },
    { name: 'SolarMax Corporation', email: 'info@solarmax.com', walletAddress: '0x2222222222222222222222222222222222222222', role: UserRole.PRODUCER, password: 'demo123' },
    { name: 'WindTech Industries', email: 'support@windtech.com', walletAddress: '0x3333333333333333333333333333333333333333', role: UserRole.PRODUCER, password: 'demo123' },

    // Grid Operators
    { name: 'Metro Grid Services', email: 'ops@metrogrid.com', walletAddress: '0x4444444444444444444444444444444444444444', role: UserRole.GRID_OPERATOR, password: 'demo123' },
    { name: 'National Power Grid', email: 'control@nationalgrid.com', walletAddress: '0x5555555555555555555555555555555555555555', role: UserRole.GRID_OPERATOR, password: 'demo123' },

    // Regulators
    { name: 'Energy Regulatory Commission', email: 'admin@energyreg.gov', walletAddress: '0x6666666666666666666666666666666666666666', role: UserRole.REGULATOR, password: 'demo123' },
    { name: 'State Utilities Board', email: 'board@stateutilities.gov', walletAddress: '0x7777777777777777777777777777777777777777', role: UserRole.REGULATOR, password: 'demo123' },

    // Traders
    { name: 'Energy Trading Partners', email: 'trading@etp.com', walletAddress: '0x8888888888888888888888888888888888888888', role: UserRole.TRADER, password: 'demo123' },
    { name: 'Quantum Energy Traders', email: 'desk@quantumenergy.com', walletAddress: '0x9999999999999999999999999999999999999999', role: UserRole.TRADER, password: 'demo123' },
    { name: 'Global Power Exchange', email: 'trade@globalpowerex.com', walletAddress: '0xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA', role: UserRole.TRADER, password: 'demo123' },
];

// DER data
const ders = [
    // Solar installations
    { name: 'Rooftop Solar Array', derType: 0, capacity: 10.5, location: 'Residential, 123 Main St', metadata: 'Tesla Solar Panels, installed 2024' },
    { name: 'Community Solar Farm', derType: 0, capacity: 250, location: 'Rural Area, County Road 45', metadata: 'Large-scale community solar project' },
    { name: 'Commercial Solar System', derType: 0, capacity: 50, location: 'Office Building, Downtown', metadata: 'Sunpower panels with microinverters' },

    // Wind turbines
    { name: 'Residential Wind Turbine', derType: 1, capacity: 5, location: 'Farm Property, Rural Route 12', metadata: 'Vertical axis wind turbine' },
    { name: 'Wind Farm Unit A', derType: 1, capacity: 150, location: 'Coastal Region, Wind Park', metadata: 'GE 2.5MW turbine' },

    // Battery storage
    { name: 'Home Battery System', derType: 2, capacity: 13.5, location: 'Residential, 456 Oak Ave', metadata: 'Tesla Powerwall 2' },
    { name: 'Commercial Battery Bank', derType: 2, capacity: 100, location: 'Industrial Complex', metadata: 'Grid-scale lithium-ion storage' },

    // Electric vehicles
    { name: 'Tesla Model 3', derType: 3, capacity: 75, location: 'Residential Garage', metadata: 'V2G capable, 2023 model' },
    { name: 'Nissan Leaf', derType: 3, capacity: 62, location: 'Residential Driveway', metadata: 'CHAdeMO V2G' },
];

// Trade history data
const generateTrades = () => {
    const trades = [];
    const energySources = ['solar', 'wind', 'hydro', 'grid', 'nuclear'];
    const now = Date.now();

    for (let i = 0; i < 1000; i++) {
        const daysAgo = Math.floor(Math.random() * 90); // Last 90 days
        const timestamp = now - (daysAgo * 24 * 60 * 60 * 1000);

        trades.push({
            buyerAddress: users[Math.floor(Math.random() * 10)].walletAddress,
            sellerAddress: users[Math.floor(Math.random() * 5)].walletAddress,
            energyAmount: (Math.random() * 100 + 10).toFixed(2),
            pricePerKwh: (Math.random() * 0.1 + 0.1).toFixed(4),
            energySource: energySources[Math.floor(Math.random() * energySources.length)],
            timestamp: new Date(timestamp),
            status: 'COMPLETED'
        });
    }

    return trades;
};

// Carbon emission data
const generateEmissions = () => {
    const emissions = [];
    const now = Date.now();

    for (let i = 0; i < 500; i++) {
        const daysAgo = Math.floor(Math.random() * 180); // Last 180 days
        const timestamp = now - (daysAgo * 24 * 60 * 60 * 1000);

        emissions.push({
            userAddress: users[Math.floor(Math.random() * users.length)].walletAddress,
            amount: (Math.random() * 50 + 10).toFixed(2),
            source: 'energy_consumption',
            timestamp: new Date(timestamp),
            offset: Math.random() > 0.5
        });
    }

    return emissions;
};

// Scenario data
const scenarios = [
    {
        name: 'Add 5kW Solar Panel',
        description: 'Evaluate ROI of installing a 5kW solar panel system',
        parameters: { capacity: 5, type: 'solar', cost: 15000 },
        results: { monthlySavings: 85, paybackYears: 7.2, carbonReduction: 3.5 }
    },
    {
        name: 'Install Battery Storage',
        description: 'Impact of adding 10kWh battery storage',
        parameters: { capacity: 10, type: 'battery', cost: 8000 },
        results: { monthlySavings: 45, paybackYears: 8.5, carbonReduction: 1.8 }
    },
    {
        name: 'Switch to 100% Renewable',
        description: 'Cost and impact of sourcing all energy from renewables',
        parameters: { renewablePercent: 100 },
        results: { monthlySavings: -15, carbonReduction: 25.5 }
    },
];

export async function seedDatabase() {
    try {
        logger.info('Starting database seeding...');

        // Sync database (create tables if they don't exist)
        await sequelize.sync({ force: true }); // WARNING: This drops all tables!
        logger.info('Database synced');

        // Create users
        logger.info('Creating users...');
        for (const userData of users) {
            const hashedPassword = await bcrypt.hash(userData.password, 10);
            await User.create({
                ...userData,
                password: hashedPassword,
                preferences: {
                    notifications: true,
                    darkMode: true,
                    language: 'en'
                }
            });
        }
        logger.info(`Created ${users.length} users`);

        // Note: DERs, trades, emissions, and scenarios would be created here
        // For now, we're just seeding users as the other models need to be defined

        logger.info('Database seeding completed successfully!');
        logger.info('Demo credentials: email: sarah.johnson@email.com, password: demo123');

    } catch (error) {
        logger.error('Error seeding database:', error);
        throw error;
    }
}

// Run seeding if this file is executed directly
if (require.main === module) {
    seedDatabase()
        .then(() => {
            logger.info('Seeding complete, exiting...');
            process.exit(0);
        })
        .catch((error) => {
            logger.error('Seeding failed:', error);
            process.exit(1);
        });
}
