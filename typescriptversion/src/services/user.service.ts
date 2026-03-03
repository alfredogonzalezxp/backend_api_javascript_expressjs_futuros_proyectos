import bcrypt from 'bcrypt';
import userRepo from '../repositories/user.repo';
import { generateToken } from '../utils/token';
import { User, CreateUserDTO, UserResponse } from '../interfaces/user.interface';

/**
 * Business Logic for User operations.
 */
export const registerUser = async (userData: CreateUserDTO): Promise<UserResponse> => {
    const existingUser = await userRepo.findByEmail(userData.email);
    if (existingUser) {
        throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(userData.password!, 10);
    const user = await userRepo.create({ ...userData, password: hashedPassword });

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
};

export const loginUser = async (email: string, passwordText: string): Promise<{ user: UserResponse; token: string }> => {
    const user = await userRepo.findByEmail(email);
    if (!user) {
        throw new Error('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(passwordText, user.password!);
    if (!isPasswordValid) {
        throw new Error('Invalid credentials');
    }

    const token = generateToken({ id: user.id, email: user.email, rol: user.rol });

    const { password, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
};

export default { registerUser, loginUser };
