module.exports = {
    preset: 'react-native',
    moduleNameMapping: {
        '^@/(.*)$': '<rootDir>/$1',
    },
    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
    transformIgnorePatterns: [
        'node_modules/(?!(react-native|@react-native|expo|@expo|@react-navigation)/)',
    ],
    testMatch: [
        '**/__tests__/**/*.(test|spec).(js|jsx|ts|tsx)',
    ],
    collectCoverageFrom: [
        'components/**/*.{js,jsx,ts,tsx}',
        'utils/**/*.{js,jsx,ts,tsx}',
        'contexts/**/*.{js,jsx,ts,tsx}',
        '!**/*.d.ts',
        '!**/node_modules/**',
    ],
};