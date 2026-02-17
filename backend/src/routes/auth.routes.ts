import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User, { UserRole } from '../models/User';
import logger from '../utils/logger';

const router = Router();

// Register new user
router.post('/register', async (req: Request, res: Response) => {
    try {
        const { walletAddress, email, password, role, name } = req.body;

        // Validate required fields
        if (!walletAddress || !role || !name) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ where: { walletAddress } });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Create user
        const user = await User.create({
            walletAddress,
            email,
            passwordHash: password,
            role: role as UserRole,
            name,
            isVerified: false,
            kycStatus: 'pending'
        });

        // Generate JWT token
        const token = jwt.sign(
            { userId: user.id, walletAddress: user.walletAddress, role: user.role },
            process.env.JWT_SECRET || 'secret',
            { expiresIn: process.env.JWT_EXPIRATION || '24h' }
        );

        logger.info(`User registered: ${user.walletAddress}`);

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: user.id,
                walletAddress: user.walletAddress,
                email: user.email,
                role: user.role,
                name: user.name,
                isVerified: user.isVerified
            }
        });
    } catch (error: any) {
        logger.error('Registration error:', error);
        res.status(500).json({ error: 'Registration failed', message: error.message });
    }
});

// Login with wallet
router.post('/login/wallet', async (req: Request, res: Response) => {
    try {
        const { walletAddress } = req.body;

        if (!walletAddress) {
            return res.status(400).json({ error: 'Wallet address required' });
        }

        // Find user
        const user = await User.findOne({ where: { walletAddress } });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user.id, walletAddress: user.walletAddress, role: user.role },
            process.env.JWT_SECRET || 'secret',
            { expiresIn: process.env.JWT_EXPIRATION || '24h' }
        );

        logger.info(`User logged in: ${user.walletAddress}`);

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                walletAddress: user.walletAddress,
                email: user.email,
                role: user.role,
                name: user.name,
                isVerified: user.isVerified
            }
        });
    } catch (error: any) {
        logger.error('Login error:', error);
        res.status(500).json({ error: 'Login failed', message: error.message });
    }
});

// Login with email/password
router.post('/login', async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password required' });
        }

        // Find user
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ error: 'Invalid credentials' });
        }

        // Verify password
        const isValid = await user.comparePassword(password);
        if (!isValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user.id, walletAddress: user.walletAddress, role: user.role },
            process.env.JWT_SECRET || 'secret',
            { expiresIn: process.env.JWT_EXPIRATION || '24h' }
        );

        logger.info(`User logged in: ${user.email}`);

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                walletAddress: user.walletAddress,
                email: user.email,
                role: user.role,
                name: user.name,
                isVerified: user.isVerified
            }
        });
    } catch (error: any) {
        logger.error('Login error:', error);
        res.status(500).json({ error: 'Login failed', message: error.message });
    }
});

export default router;
