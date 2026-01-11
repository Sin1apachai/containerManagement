import bcrypt from 'bcryptjs';

export interface User {
    id: string;
    email: string;
    password: string; // hashed
    name: string;
    role: 'admin' | 'operator' | 'viewer';
}

// Hardcoded users (password is hashed)
// Default: admin / admin
const USERS: User[] = [
    {
        id: '1',
        email: 'admin',
        password: '$2b$12$ZgqkkBmrLQPK1neO3UvcJudYt/bKAuwV7yHCwvmxmZAXZISpZVmC6', // 'admin' hashed
        name: 'Administrator',
        role: 'admin',
    },
];

export async function findUserByEmail(email: string): Promise<User | null> {
    const user = USERS.find(u => u.email === email);
    return user || null;
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(password, hash);
}

export async function hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 12);
}

// Helper to generate password hash (for development)
export async function generatePasswordHash(password: string) {
    const hash = await hashPassword(password);
    console.log(`Password: ${password}`);
    console.log(`Hash: ${hash}`);
    return hash;
}
