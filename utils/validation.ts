import { LoginFormData, ValidationErrors } from '@/types/auth';

/**
 * Validates login form data and returns validation errors
 * @param formData - The form data to validate
 * @returns ValidationErrors object with field-specific error messages
 */
export const validateLoginForm = (formData: LoginFormData): ValidationErrors => {
    const errors: ValidationErrors = {};

    // Server validation
    if (!formData.server.trim()) {
        errors.server = 'Server/Domain is required';
    } else if (formData.server.trim().length < 3) {
        errors.server = 'Server/Domain must be at least 3 characters';
    }

    // Username validation
    if (!formData.username.trim()) {
        errors.username = 'Username is required';
    } else if (formData.username.trim().length < 2) {
        errors.username = 'Username must be at least 2 characters';
    }

    // Password validation
    if (!formData.password.trim()) {
        errors.password = 'Password is required';
    } else if (formData.password.trim().length < 3) {
        errors.password = 'Password must be at least 3 characters';
    }

    return errors;
};

/**
 * Checks if the validation errors object has any errors
 * @param errors - ValidationErrors object
 * @returns boolean indicating if there are any errors
 */
export const hasValidationErrors = (errors: ValidationErrors): boolean => {
    return Object.keys(errors).length > 0;
};

/**
 * Formats server URL by adding protocol if missing
 * @param server - Raw server input
 * @returns Formatted server URL
 */
export const formatServerUrl = (server: string): string => {
    const trimmed = server.trim();
    if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
        return `https://${trimmed}`;
    }
    return trimmed;
};

/**
 * Simulates an API call delay
 * @param delay - Delay in milliseconds
 * @returns Promise that resolves after the delay
 */
export const simulateApiDelay = (delay: number = 1500): Promise<void> => {
    return new Promise((resolve) => setTimeout(resolve, delay));
};