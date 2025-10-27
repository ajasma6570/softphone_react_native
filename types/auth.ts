/**
 * Authentication related type definitions for Difuse Phone
 */

export interface Credentials {
    server: string;
    username: string;
    password: string;
    port?: number;
    protocol?: 'UDP' | 'TCP' | 'TLS';
}

export interface AuthState {
    isAuthenticated: boolean;
    isLoading: boolean;
    credentials: Credentials | null;
    error: string | null;
}

export interface AuthContextType extends AuthState {
    login: (credentials: Credentials) => Promise<boolean>;
    logout: () => Promise<void>;
    restoreSession: () => Promise<void>;
    clearError: () => void;
}

export interface ValidationErrors {
    server?: string;
    username?: string;
    password?: string;
    stunServer?: string;
}

export interface LoginFormData {
    server: string;
    username: string;
    password: string;
    stunServer: string;
}

export interface AdvancedSettings {
    port: number;
    protocol: 'UDP' | 'TCP' | 'TLS';
}