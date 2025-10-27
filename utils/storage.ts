import { Credentials } from '@/types/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
    CREDENTIALS: '@difuse_phone_credentials',
    SESSION: '@difuse_phone_session',
} as const;

/**
 * Saves user credentials to AsyncStorage
 * @param credentials - User credentials to save
 */
export const saveCredentials = async (credentials: Credentials): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEYS.CREDENTIALS, JSON.stringify(credentials));
    } catch (error) {
        console.error('Failed to save credentials:', error);
        throw new Error('Failed to save credentials');
    }
};

/**
 * Retrieves user credentials from AsyncStorage
 * @returns Stored credentials or null if not found
 */
export const getCredentials = async (): Promise<Credentials | null> => {
    try {
        const stored = await AsyncStorage.getItem(STORAGE_KEYS.CREDENTIALS);
        return stored ? JSON.parse(stored) : null;
    } catch (error) {
        console.error('Failed to retrieve credentials:', error);
        return null;
    }
};

/**
 * Removes credentials from AsyncStorage
 */
export const removeCredentials = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEYS.CREDENTIALS);
    } catch (error) {
        console.error('Failed to remove credentials:', error);
    }
};

/**
 * Saves session data to AsyncStorage
 * @param sessionData - Session data to save
 */
export const saveSession = async (sessionData: any): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionData));
    } catch (error) {
        console.error('Failed to save session:', error);
        throw new Error('Failed to save session');
    }
};

/**
 * Retrieves session data from AsyncStorage
 * @returns Stored session data or null if not found
 */
export const getSession = async (): Promise<any | null> => {
    try {
        const stored = await AsyncStorage.getItem(STORAGE_KEYS.SESSION);
        return stored ? JSON.parse(stored) : null;
    } catch (error) {
        console.error('Failed to retrieve session:', error);
        return null;
    }
};

/**
 * Removes session data from AsyncStorage
 */
export const removeSession = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEYS.SESSION);
    } catch (error) {
        console.error('Failed to remove session:', error);
    }
};

/**
 * Clears all app data from AsyncStorage
 */
export const clearAllData = async (): Promise<void> => {
    try {
        await AsyncStorage.multiRemove([STORAGE_KEYS.CREDENTIALS, STORAGE_KEYS.SESSION]);
    } catch (error) {
        console.error('Failed to clear all data:', error);
    }
};