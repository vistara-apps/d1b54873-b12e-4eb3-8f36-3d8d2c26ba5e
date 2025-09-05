import { useState, useCallback, useEffect } from 'react';
import { useWalletClient } from 'wagmi';
import { WalletClient } from 'viem';
import {
  createPaymentClient,
  createPaymentWallet,
  makePaymentRequest,
  testX402Flow,
  checkUSDCBalance,
  PaymentResponse,
  PaymentConfig,
} from '../payment';

export interface UseX402PaymentOptions {
  config?: PaymentConfig;
  autoConnect?: boolean;
}

export interface X402PaymentState {
  isConnected: boolean;
  isLoading: boolean;
  error: string | null;
  balance: string;
  hasBalance: boolean;
  lastPayment: PaymentResponse | null;
}

export function useX402Payment(options: UseX402PaymentOptions = {}) {
  const { data: walletClient } = useWalletClient();
  const [state, setState] = useState<X402PaymentState>({
    isConnected: false,
    isLoading: false,
    error: null,
    balance: '0.00',
    hasBalance: false,
    lastPayment: null,
  });

  // Update connection status when wallet client changes
  useEffect(() => {
    setState(prev => ({
      ...prev,
      isConnected: !!walletClient,
      error: walletClient ? null : 'Wallet not connected',
    }));
  }, [walletClient]);

  // Check USDC balance when wallet connects
  useEffect(() => {
    if (walletClient && options.autoConnect !== false) {
      checkBalance();
    }
  }, [walletClient]);

  const checkBalance = useCallback(async () => {
    if (!walletClient) {
      setState(prev => ({ ...prev, error: 'Wallet not connected' }));
      return;
    }

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const balanceResult = await checkUSDCBalance(walletClient);
      setState(prev => ({
        ...prev,
        balance: balanceResult.balance,
        hasBalance: balanceResult.hasBalance,
        isLoading: false,
      }));
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        error: error.message || 'Failed to check balance',
        isLoading: false,
      }));
    }
  }, [walletClient]);

  const makeRequest = useCallback(async (
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    url: string,
    data?: any
  ): Promise<PaymentResponse> => {
    if (!walletClient) {
      const errorResponse: PaymentResponse = {
        success: false,
        error: 'Wallet not connected',
        paymentRequired: false,
      };
      setState(prev => ({ ...prev, lastPayment: errorResponse }));
      return errorResponse;
    }

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const client = createPaymentClient(walletClient, options.config);
      const response = await makePaymentRequest(client, method, url, data);
      
      setState(prev => ({
        ...prev,
        lastPayment: response,
        isLoading: false,
        error: response.success ? null : response.error || 'Request failed',
      }));

      return response;
    } catch (error: any) {
      const errorResponse: PaymentResponse = {
        success: false,
        error: error.message || 'Request failed',
        paymentRequired: false,
      };
      
      setState(prev => ({
        ...prev,
        lastPayment: errorResponse,
        error: errorResponse.error || null,
        isLoading: false,
      }));

      return errorResponse;
    }
  }, [walletClient, options.config]);

  const testPaymentFlow = useCallback(async (): Promise<PaymentResponse> => {
    if (!walletClient) {
      const errorResponse: PaymentResponse = {
        success: false,
        error: 'Wallet not connected',
        paymentRequired: false,
      };
      setState(prev => ({ ...prev, lastPayment: errorResponse }));
      return errorResponse;
    }

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await testX402Flow(walletClient);
      
      setState(prev => ({
        ...prev,
        lastPayment: response,
        isLoading: false,
        error: response.success ? null : response.error || 'Test failed',
      }));

      return response;
    } catch (error: any) {
      const errorResponse: PaymentResponse = {
        success: false,
        error: error.message || 'Test failed',
        paymentRequired: false,
      };
      
      setState(prev => ({
        ...prev,
        lastPayment: errorResponse,
        error: errorResponse.error || null,
        isLoading: false,
      }));

      return errorResponse;
    }
  }, [walletClient]);

  const createPaymentWalletFromKey = useCallback((privateKey: string, chain: 'base' | 'base-sepolia' = 'base-sepolia') => {
    try {
      return createPaymentWallet(privateKey, chain);
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        error: error.message || 'Failed to create wallet',
      }));
      return null;
    }
  }, []);

  return {
    // State
    ...state,
    
    // Actions
    checkBalance,
    makeRequest,
    testPaymentFlow,
    createPaymentWalletFromKey,
    
    // Utilities
    walletClient,
  };
}
