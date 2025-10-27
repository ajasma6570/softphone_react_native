/**
 * Unit tests for validation utilities
 * 
 * These tests verify form validation logic for the login screen.
 * To run these tests, install Jest: npm install --save-dev jest @types/jest
 * Then run: npm test
 */

import { formatServerUrl, hasValidationErrors, validateLoginForm } from '@/utils/validation';

// Test validation functions (uncomment when Jest is available)
/*
describe('Validation Utils', () => {
  describe('validateLoginForm', () => {
    it('should return no errors for valid form data', () => {
      const formData = {
        server: 'pbx.difusedns.com',
        username: 'testuser',
        password: 'testpass123'
      };
      
      const errors = validateLoginForm(formData);
      expect(Object.keys(errors)).toHaveLength(0);
    });

    it('should return error for empty server', () => {
      const formData = {
        server: '',
        username: 'testuser',
        password: 'testpass123'
      };
      
      const errors = validateLoginForm(formData);
      expect(errors.server).toBe('Server/Domain is required');
    });

    it('should return error for empty username', () => {
      const formData = {
        server: 'pbx.difusedns.com',
        username: '',
        password: 'testpass123'
      };
      
      const errors = validateLoginForm(formData);
      expect(errors.username).toBe('Username is required');
    });

    it('should return error for empty password', () => {
      const formData = {
        server: 'pbx.difusedns.com',
        username: 'testuser',
        password: ''
      };
      
      const errors = validateLoginForm(formData);
      expect(errors.password).toBe('Password is required');
    });

    it('should return error for short server name', () => {
      const formData = {
        server: 'ab',
        username: 'testuser',
        password: 'testpass123'
      };
      
      const errors = validateLoginForm(formData);
      expect(errors.server).toBe('Server/Domain must be at least 3 characters');
    });
  });

  describe('hasValidationErrors', () => {
    it('should return false for empty errors object', () => {
      expect(hasValidationErrors({})).toBe(false);
    });

    it('should return true for errors object with errors', () => {
      expect(hasValidationErrors({ server: 'Server is required' })).toBe(true);
    });
  });

  describe('formatServerUrl', () => {
    it('should add https:// to server without protocol', () => {
      expect(formatServerUrl('pbx.difusedns.com')).toBe('https://pbx.difusedns.com');
    });

    it('should not modify server with http://', () => {
      expect(formatServerUrl('http://pbx.difusedns.com')).toBe('http://pbx.difusedns.com');
    });

    it('should not modify server with https://', () => {
      expect(formatServerUrl('https://pbx.difusedns.com')).toBe('https://pbx.difusedns.com');
    });

    it('should trim whitespace', () => {
      expect(formatServerUrl('  pbx.difusedns.com  ')).toBe('https://pbx.difusedns.com');
    });
  });
});
*/

// Manual test runner for validation (can be run directly)
export const runValidationTests = () => {
    console.log('Testing validation utilities...');

    // Test 1: Valid form data
    const validData = {
        server: 'pbx.difusedns.com',
        username: 'testuser',
        password: 'testpass123'
    };
    const validErrors = validateLoginForm(validData);
    console.log('✓ Valid form data should have no errors:', Object.keys(validErrors).length === 0);

    // Test 2: Empty server
    const emptyServerData = { ...validData, server: '' };
    const emptyServerErrors = validateLoginForm(emptyServerData);
    console.log('✓ Empty server should have error:', emptyServerErrors.server === 'Server/Domain is required');

    // Test 3: hasValidationErrors
    console.log('✓ Empty errors object should return false:', hasValidationErrors({}) === false);
    console.log('✓ Errors object with errors should return true:', hasValidationErrors({ server: 'error' }) === true);

    // Test 4: formatServerUrl
    console.log('✓ Should add https:// to plain domain:', formatServerUrl('pbx.difusedns.com') === 'https://pbx.difusedns.com');
    console.log('✓ Should preserve existing https://', formatServerUrl('https://pbx.difusedns.com') === 'https://pbx.difusedns.com');

    console.log('All validation tests completed!');
};