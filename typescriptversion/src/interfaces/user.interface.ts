export interface User {
    id: number;
    nombre: string;
    email: string;
    password?: string;
    rol: string;
    created_at?: Date;
}

export type CreateUserDTO = Omit<User, 'id' | 'created_at'>;
export type UserResponse = Omit<User, 'password'>;
