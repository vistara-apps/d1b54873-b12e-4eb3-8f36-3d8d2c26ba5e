'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useX402Payment } from '@/lib/hooks/useX402Payment';
import { formatPaymentAmount } from '@/lib/payment';
import { 
  CreditCard, 
  Wallet, 
  CheckCircle, 
  XCircle, 
  Loader2, 
  DollarSign,
  AlertCircle,
  ExternalLink
} from 'lucide-react';

export function PaymentDemo() {
  const [testUrl, setTestUrl] = useState('https://x402.org/protected');
  const [customAmount, setCustomAmount] = useState('0.01');
  
  const {
    isConnected,
    isLoading,
    error,
    balance,
    hasBalance,
    lastPayment,
    checkBalance,
    makeRequest,
    testPaymentFlow,
    walletClient,
  } = useX402Payment({
    config: {
      chain: 'base-sepolia',
    },
    autoConnect: true,
  });

  const handleTestPayment = async () => {
    await testPaymentFlow();
  };

  const handleCustomRequest = async () => {
    if (!testUrl) return;
    await makeRequest('GET', testUrl);
  };

  const handleCheckBalance = async () => {
    await checkBalance();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 mb-2">
          <CreditCard className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-bold text-text-primary">x402 Payment Demo</h2>
        </div>
        <p className="text-text-secondary text-sm">
          Test the x402 payment protocol with USDC on Base
        </p>
      </div>

      {/* Connection Status */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-text-primary">Wallet Status</h3>
          <div className="flex items-center gap-2">
            {isConnected ? (
              <CheckCircle className="w-5 h-5 text-green-400" />
            ) : (
              <XCircle className="w-5 h-5 text-red-400" />
            )}
            <span className={`text-sm ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
              {isConnected ? 'Connected' : 'Not Connected'}
            </span>
          </div>
        </div>

        {isConnected && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">USDC Balance:</span>
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-green-400" />
                <span className="font-mono text-text-primary">{balance} USDC</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCheckBalance}
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Refresh'}
                </Button>
              </div>
            </div>

            {!hasBalance && (
              <div className="flex items-center gap-2 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <AlertCircle className="w-4 h-4 text-yellow-400" />
                <span className="text-sm text-yellow-400">
                  Low USDC balance. You may need to fund your wallet for payments.
                </span>
              </div>
            )}
          </div>
        )}

        {!isConnected && (
          <div className="text-center py-4">
            <Wallet className="w-8 h-8 mx-auto mb-2 text-text-secondary" />
            <p className="text-text-secondary text-sm">
              Connect your wallet to test x402 payments
            </p>
          </div>
        )}
      </Card>

      {/* Test Payment Flow */}
      <Card className="p-4">
        <h3 className="font-semibold text-text-primary mb-4">Test x402 Flow</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Test Endpoint
            </label>
            <Input
              type="text"
              value={testUrl}
              onChange={setTestUrl}
              placeholder="https://x402.org/protected"
              className="mb-2"
            />
            <p className="text-xs text-text-secondary">
              Try the official x402 demo endpoint or enter your own
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="primary"
              onClick={handleTestPayment}
              disabled={!isConnected || isLoading}
              className="flex items-center gap-2"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <CreditCard className="w-4 h-4" />
              )}
              Test Official Demo
            </Button>

            <Button
              variant="secondary"
              onClick={handleCustomRequest}
              disabled={!isConnected || isLoading || !testUrl}
              className="flex items-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              Test Custom URL
            </Button>
          </div>
        </div>
      </Card>

      {/* Payment Result */}
      {(lastPayment || error) && (
        <Card className="p-4">
          <h3 className="font-semibold text-text-primary mb-4">Payment Result</h3>
          
          {error && (
            <div className="flex items-start gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg mb-4">
              <XCircle className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <p className="text-red-400 font-medium">Error</p>
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            </div>
          )}

          {lastPayment && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                {lastPayment.success ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-400" />
                )}
                <span className={`font-medium ${lastPayment.success ? 'text-green-400' : 'text-red-400'}`}>
                  {lastPayment.success ? 'Payment Successful' : 'Payment Failed'}
                </span>
              </div>

              {lastPayment.paymentRequired && (
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <p className="text-blue-400 font-medium mb-1">Payment Required</p>
                  {lastPayment.paymentAmount && (
                    <p className="text-blue-300 text-sm">
                      Amount: {formatPaymentAmount(lastPayment.paymentAmount, lastPayment.paymentToken)}
                    </p>
                  )}
                </div>
              )}

              {lastPayment.data && (
                <div className="p-3 bg-gray-500/10 border border-gray-500/20 rounded-lg">
                  <p className="text-text-secondary text-sm mb-1">Response Data:</p>
                  <pre className="text-xs text-text-primary font-mono overflow-x-auto">
                    {JSON.stringify(lastPayment.data, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          )}
        </Card>
      )}

      {/* How it Works */}
      <Card className="p-4">
        <h3 className="font-semibold text-text-primary mb-4">How x402 Works</h3>
        <div className="space-y-3 text-sm text-text-secondary">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-primary/20 text-primary rounded-full flex items-center justify-center text-xs font-bold">
              1
            </div>
            <p>Your app makes an HTTP request to a protected resource</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-primary/20 text-primary rounded-full flex items-center justify-center text-xs font-bold">
              2
            </div>
            <p>Server responds with 402 Payment Required and payment details</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-primary/20 text-primary rounded-full flex items-center justify-center text-xs font-bold">
              3
            </div>
            <p>x402-axios automatically handles the payment using your wallet</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-primary/20 text-primary rounded-full flex items-center justify-center text-xs font-bold">
              4
            </div>
            <p>Request is retried with payment proof and succeeds</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
