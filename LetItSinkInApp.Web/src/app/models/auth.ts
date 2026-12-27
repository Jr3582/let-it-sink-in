export interface UserLogin {
    username: string;
    password: string;
}

export interface Register {
    username: string;
    password: string;
    email: string;
}

export interface UserResponse {
    id: number;
    username: string;
    email: string;
    createdAt: string;
}

export interface LoginResponse {
    token: string;
    userResponse: UserResponse;
}