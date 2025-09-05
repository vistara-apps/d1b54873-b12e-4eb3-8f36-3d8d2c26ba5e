import { describe, it, expect, vi } from 'vitest';
import { formatPaymentAmount } from '../payment';

// Mock viem and x402-axios for testing
vi.mock('viem', () => ({
  createWalletClient: vi.fn(),
  http: vi.fn(),
  base: { id: 8453, name: 'Base' },
  baseSepolia: { id: 84532, name: 'Base Sepolia' },
}));

vi.mock('viem/accounts', () => ({
  privateKeyToAccount: vi.fn(),
}));

vi.mock('x402-axios', () => ({
  withPaymentInterceptor: vi.fn((axiosInstance) => axiosInstance),
}));

describe('Payment utilities', () => {
  describe('formatPaymentAmount', () => {
    it('should format payment amount correctly', () => {
      expect(formatPaymentAmount('1.0')).toBe('1.000000 USDC');
      expect(formatPaymentAmount('0.001')).toBe('0.001000 USDC');
      expect(formatPaymentAmount('10.5', 'ETH')).toBe('10.500000 ETH');
    });

    it('should handle string numbers', () => {
      expect(formatPaymentAmount('0.000001')).toBe('0.000001 USDC');
      expect(formatPaymentAmount('1000')).toBe('1000.000000 USDC');
    });

    it('should use default token when not specified', () => {
      expect(formatPaymentAmount('5.5')).toBe('5.500000 USDC');
    });
  });
});

describe('Payment integration', () => {
  it('should have x402-axios available', () => {
    // This test ensures the package is properly installed
    expect(() => require('x402-axios')).not.toThrow();
  });

  it('should have required viem exports', () => {
    const viem = require('viem');
    expect(viem.createWalletClient).toBeDefined();
    expect(viem.http).toBeDefined();
  });
});
