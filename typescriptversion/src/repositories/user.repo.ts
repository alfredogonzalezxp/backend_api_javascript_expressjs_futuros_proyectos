import { pool } from '../config/db';
import { User, CreateUserDTO } from '../interfaces/user.interface';

/**
 * Data Access Layer for User entities.
 */
export const findByEmail = async (email: string): Promise<User | undefined> => {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0];
};

export const create = async (user: CreateUserDTO): Promise<User> => {
    const { nombre, email, password, rol = 'User' } = user as any; // Cast as any for legacy compatibility with schema
    const query = `
    INSERT INTO users (nombre, email, password, rol)
    VALUES ($1, $2, $3, $4)
    RETURNING id, nombre, email, rol, created_at
  `;
    const values = [nombre, email, password, rol];
    const result = await pool.query(query, values);
    return result.rows[0];
};

export default { findByEmail, create };
