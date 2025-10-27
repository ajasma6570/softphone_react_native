/**
 * Color scheme and styling constants for Difuse Phone
 */

export const Colors = {
    // Primary colors
    difuse: '#031159',
    navy: '#001B4D',
    purple: '#6B5DB5',
    green: '#4CAF50',
    red: '#FF6B6B',

    // Neutral colors
    lightGray: '#F9F9F9',
    borderGray: '#E0E0E0',
    textGray: '#666666',
    white: '#FFFFFF',
    black: '#000000',

    // State colors
    error: '#FF6B6B',
    success: '#4CAF50',
    warning: '#FFA726',
    info: '#6B5DB5',
} as const;

export const Spacing = {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
} as const;

export const FontSizes = {
    small: 13,
    label: 14,
    input: 16,
    button: 18,
    subtitle: 16,
    title: 20,
} as const;

export const FontWeights = {
    regular: '400' as const,
    semibold: '600' as const,
    bold: '700' as const,
};

export const BorderRadius = {
    small: 8,
    medium: 12,
    large: 16,
} as const;

export const Opacity = {
    disabled: 0.6,
    pressed: 0.7,
} as const;