'use client';

import { AppShell } from '@/components/layout/AppShell';
import { PaymentDemo } from '@/components/features/PaymentDemo';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CreditCard, ArrowLeft, ExternalLink, Github } from 'lucide-react';
import Link from 'next/link';

export default function PaymentsPage() {
  return (
    <AppShell>
      <div className="px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">x402 Payments</h1>
              <p className="text-text-secondary text-sm">
                Internet-native payments with USDC on Base
              </p>
            </div>
          </div>
        </div>

        {/* Introduction */}
        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-text-primary mb-2">
                What is x402?
              </h2>
              <p className="text-text-secondary mb-4 leading-relaxed">
                x402 is an open payment protocol that enables instant, automatic stablecoin payments 
                directly over HTTP. Built around the HTTP 402 "Payment Required" status code, it allows 
                APIs, apps, and AI agents to transact seamlessly without accounts, sessions, or complex authentication.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="text-center p-3 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary">0%</div>
                  <div className="text-sm text-text-secondary">Protocol Fees</div>
                </div>
                <div className="text-center p-3 bg-green-500/10 rounded-lg">
                  <div className="text-2xl font-bold text-green-400">~2s</div>
                  <div className="text-sm text-text-secondary">Settlement Time</div>
                </div>
                <div className="text-center p-3 bg-blue-500/10 rounded-lg">
                  <div className="text-2xl font-bold text-blue-400">$0.001</div>
                  <div className="text-sm text-text-secondary">Min Payment</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                  onClick={() => window.open('https://x402.org', '_blank')}
                >
                  <ExternalLink className="w-4 h-4" />
                  Learn More
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                  onClick={() => window.open('https://github.com/coinbase/x402', '_blank')}
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Payment Demo */}
        <PaymentDemo />

        {/* Implementation Details */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Implementation Details
          </h2>
          
          <div className="space-y-4 text-sm text-text-secondary">
            <div>
              <h3 className="font-semibold text-text-primary mb-2">Technologies Used</h3>
              <ul className="list-disc list-inside space-y-1">
                <li><strong>x402-axios:</strong> Axios interceptor for automatic payment handling</li>
                <li><strong>wagmi:</strong> React hooks for Ethereum wallet integration</li>
                <li><strong>viem:</strong> TypeScript interface for Ethereum</li>
                <li><strong>OnchainKit:</strong> Coinbase's toolkit for onchain apps</li>
                <li><strong>Base:</strong> Ethereum L2 for fast, low-cost transactions</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-text-primary mb-2">Key Features Implemented</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>✅ Automatic 402 Payment Required response handling</li>
                <li>✅ USDC balance checking on Base network</li>
                <li>✅ Wallet client integration with wagmi</li>
                <li>✅ Payment transaction confirmation</li>
                <li>✅ Error handling and user feedback</li>
                <li>✅ End-to-end payment flow testing</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-text-primary mb-2">Code Example</h3>
              <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-xs text-gray-300">
{`import { withPaymentInterceptor } from 'x402-axios';
import { useWalletClient } from 'wagmi';
import axios from 'axios';

// Create payment-enabled axios client
const { data: walletClient } = useWalletClient();
const api = withPaymentInterceptor(
  axios.create({ baseURL: 'https://api.example.com' }),
  walletClient
);

// Make request - payment handled automatically
const response = await api.get('/paid-endpoint');`}
                </pre>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
