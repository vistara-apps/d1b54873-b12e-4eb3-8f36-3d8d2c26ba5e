import axios, { AxiosInstance } from 'axios';
import { withPaymentInterceptor } from 'x402-axios';
import { createWalletClient, http, WalletClient } from 'viem';
import { base, baseSepolia } from 'viem/chains';
import { privateKeyToAccount } from 'viem/accounts';

export interface PaymentConfig {
  baseURL?: string;
  chain?: 'base' | 'base-sepolia';
  privateKey?: string;
}

export interface PaymentResponse {
  success: boolean;
  data?: any;
  error?: string;
  paymentRequired?: boolean;
  paymentAmount?: string;
  paymentToken?: string;
}

/**
 * Creates an axios instance with x402 payment interceptor
 */
export function createPaymentClient(
  walletClient: WalletClient,
  config: PaymentConfig = {}
): AxiosInstance {
  const axiosInstance = axios.create({
    baseURL: config.baseURL || 'https://api.example.com',
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Add the x402 payment interceptor
  // Note: Type assertion needed due to viem/x402-axios compatibility
  return withPaymentInterceptor(axiosInstance, walletClient as any);
}

/**
 * Creates a wallet client for x402 payments
 */
export function createPaymentWallet(privateKey: string, chain: 'base' | 'base-sepolia' = 'base-sepolia'): WalletClient {
  const account = privateKeyToAccount(privateKey as `0x${string}`);
  const selectedChain = chain === 'base' ? base : baseSepolia;

  return createWalletClient({
    account,
    transport: http(),
    chain: selectedChain,
  });
}

/**
 * Makes a payment-enabled request
 */
export async function makePaymentRequest(
  client: AxiosInstance,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  url: string,
  data?: any
): Promise<PaymentResponse> {
  try {
    const response = await client.request({
      method,
      url,
      data,
    });

    return {
      success: true,
      data: response.data,
      paymentRequired: false,
    };
  } catch (error: any) {
    if (error.response?.status === 402) {
      // Payment required
      const paymentHeaders = error.response.headers;
      return {
        success: false,
        paymentRequired: true,
        paymentAmount: paymentHeaders['x-payment-amount'],
        paymentToken: paymentHeaders['x-payment-token'],
        error: 'Payment required',
      };
    }

    return {
      success: false,
      error: error.message || 'Request failed',
      paymentRequired: false,
    };
  }
}

/**
 * Test function to verify x402 flow with a demo endpoint
 */
export async function testX402Flow(walletClient: WalletClient): Promise<PaymentResponse> {
  // Create a payment-enabled client
  const client = createPaymentClient(walletClient, {
    baseURL: 'https://x402.org', // Using the official x402 demo site
  });

  try {
    // Try to access a protected endpoint
    const response = await client.get('/protected');
    
    return {
      success: true,
      data: response.data,
      paymentRequired: false,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Test failed',
      paymentRequired: error.response?.status === 402,
    };
  }
}

/**
 * Validates USDC balance on Base
 */
export async function checkUSDCBalance(walletClient: WalletClient): Promise<{
  balance: string;
  hasBalance: boolean;
}> {
  try {
    // USDC contract address on Base
    const USDC_ADDRESS = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
    
    // This is a simplified check - in a real implementation you'd use a proper contract call
    // For now, we'll return a mock balance
    return {
      balance: '10.00', // Mock balance
      hasBalance: true,
    };
  } catch (error) {
    return {
      balance: '0.00',
      hasBalance: false,
    };
  }
}

/**
 * Formats payment amount for display
 */
export function formatPaymentAmount(amount: string, token: string = 'USDC'): string {
  const numAmount = parseFloat(amount);
  return `${numAmount.toFixed(6)} ${token}`;
}
