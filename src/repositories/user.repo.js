/**
 * USER REPOSITORY
 * Responsible for direct data access and SQL queries for User entities.
 */
const { pool } = require('../config/db');

/**
 * Find a user by their unique email address.
 */
const findByEmail = async (email) => {
  const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  return result.rows[0];
};

/**
 * Create a new user record in the database.
 */
const create = async (user) => {
  const { name, email, password, rol = 'User' } = user;
  const query = `
    INSERT INTO users (nombre, email, password, rol)
    VALUES ($1, $2, $3, $4)
    RETURNING id, nombre, email, rol, created_at
  `;
  const values = [name, email, password, rol];
  const result = await pool.query(query, values);
  return result.rows[0];
};

/**
 * Find all users in the database.
 */
const findAll = async () => {
  const result = await pool.query('SELECT id, nombre, email, rol, created_at FROM users');
  return result.rows;
};

module.exports = { findByEmail, create, findAll };
