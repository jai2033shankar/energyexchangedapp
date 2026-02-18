import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';
import bcrypt from 'bcryptjs';

export enum UserRole {
    PROSUMER = 'prosumer',
    CONSUMER = 'consumer',
    PRODUCER = 'producer',
    GRID_OPERATOR = 'grid_operator',
    REGULATOR = 'regulator',
    TRADER = 'trader'
}

interface UserAttributes {
    id: number;
    walletAddress: string;
    email?: string;
    passwordHash?: string;
    role: UserRole;
    name: string;
    isVerified: boolean;
    kycStatus: string;
    preferences?: any;
    createdAt?: Date;
    updatedAt?: Date;
}

interface UserCreationAttributes extends Optional<UserAttributes, 'id' | 'isVerified' | 'kycStatus'> {
    password?: string;
    preferences?: any;
}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
    public id!: number;
    public walletAddress!: string;
    public email?: string;
    public passwordHash?: string;
    public role!: UserRole;
    public name!: string;
    public isVerified!: boolean;
    public kycStatus!: string;
    public preferences?: any; // JSONb

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    public async comparePassword(password: string): Promise<boolean> {
        if (!this.passwordHash) return false;
        return bcrypt.compare(password, this.passwordHash);
    }
}

User.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        walletAddress: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                is: /^0x[a-fA-F0-9]{40}$/
            }
        },
        email: {
            type: DataTypes.STRING,
            allowNull: true,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        passwordHash: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        role: {
            type: DataTypes.ENUM(...Object.values(UserRole)),
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        isVerified: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
        kycStatus: {
            type: DataTypes.STRING,
            defaultValue: 'pending',
        },
        preferences: {
            type: DataTypes.JSONB,
            allowNull: true,
        },
    },
    {
        sequelize,
        tableName: 'users',
        hooks: {
            beforeCreate: async (user: User) => {
                if (user.passwordHash) {
                    user.passwordHash = await bcrypt.hash(user.passwordHash, 10);
                }
            },
            beforeUpdate: async (user: User) => {
                if (user.changed('passwordHash') && user.passwordHash) {
                    user.passwordHash = await bcrypt.hash(user.passwordHash, 10);
                }
            },
        },
    }
);

export default User;
