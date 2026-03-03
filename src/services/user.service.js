/**
 * USER SERVICE
 * Contains business logic for user-related actions.
 * Decoupled from the delivery mechanism (HTTP/Express).
 */
const bcrypt = require('bcrypt');
const userRepo = require('../repositories/user.repo');
const { generateToken } = require('../utils/token');

/**
 * Validates user data and creates a new user in the database.
 */
const registerUser = async (userData) => {
    // Check if the user already exists to prevent duplicate accounts.
    const existingUser = await userRepo.findByEmail(userData.email);
    if (existingUser) {
        throw new Error('User already exists');
    }

    // HASHING THE PASSWORD:
    // We generate a 'salt' and then hash the password using bcrypt.
    // This ensures that even if our database is compromised, the actual passwords are not exposed.
    const salt = await bcrypt.genSalt(10);
    userData.password = await bcrypt.hash(userData.password, salt);

    // Save the user with the now-hashed password.
    return await userRepo.create(userData);
};

/**
 * Verifies credentials and generates a JWT token for authentication.
 */
const loginUser = async (email, password) => {
    // 1. Look for the user in the database by their email.
    const user = await userRepo.findByEmail(email);
    if (!user) {
        throw new Error('Invalid credentials');
    }

    // 2. Compare the provided plain-text password with the hashed password stored in the database.
    // bcrypt.compare() handles the salt extraction and hashing of the input password for us.
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new Error('Invalid credentials');
    }

    // 3. Generate a JWT token if the credentials are valid.
    const token = generateToken({ id: user.id, email: user.email, rol: user.rol });

    // 4. Remove the password hash from the object before returning it for security.
    delete user.password;
    return { user, token };
};

/**
 * Retrieves all users from the database.
 */
const getAllUsers = async () => {
    return await userRepo.findAll();
};

module.exports = { registerUser, loginUser, getAllUsers };
