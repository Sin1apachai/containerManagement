import bcrypt from 'bcryptjs';

async function generateHash() {
    const password = 'admin';
    const hash = await bcrypt.hash(password, 12);
    console.log('Password:', password);
    console.log('Hash:', hash);

    // Test verification
    const isValid = await bcrypt.compare(password, hash);
    console.log('Verification test:', isValid);
}

generateHash();
