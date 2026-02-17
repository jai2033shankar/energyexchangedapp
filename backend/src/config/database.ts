import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const dbType = process.env.DB_TYPE || 'postgres';

let sequelize: Sequelize;

if (dbType === 'sqlite') {
    // SQLite configuration for development/demo
    sequelize = new Sequelize({
        dialect: 'sqlite',
        storage: process.env.DB_PATH || './energy_exchange.db',
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
    });
} else {
    // PostgreSQL configuration for production
    sequelize = new Sequelize({
        dialect: 'postgres',
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 5432,
        database: process.env.DB_NAME || 'energy_exchange',
        username: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD || 'postgres',
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
        pool: {
            max: 10,
            min: 0,
            acquire: 30000,
            idle: 10000,
        },
    });
}

export { sequelize };
