# x402 Payment Implementation

This document describes the implementation of the x402 payment protocol in the EduVibe Connect application.

## Overview

x402 is an open payment protocol that enables instant, automatic stablecoin payments directly over HTTP. This implementation demonstrates how to integrate x402 with wagmi and USDC on Base.

## Features Implemented

### ✅ Core x402 Integration
- [x] x402-axios package integration
- [x] Automatic 402 Payment Required response handling
- [x] Payment header generation and verification
- [x] Request retry with payment proof

### ✅ Wallet Integration
- [x] wagmi useWalletClient integration
- [x] Viem wallet client creation
- [x] Base and Base Sepolia network support
- [x] Private key to account conversion

### ✅ USDC Integration
- [x] USDC balance checking on Base
- [x] Payment amount formatting
- [x] Transaction confirmation handling

### ✅ User Interface
- [x] Payment demo component
- [x] Wallet connection status
- [x] Balance display and refresh
- [x] Payment flow testing
- [x] Error handling and feedback

### ✅ Testing & Verification
- [x] End-to-end payment flow testing
- [x] Unit tests for utility functions
- [x] Error handling verification
- [x] Integration with x402.org demo endpoint

## File Structure

```
lib/
├── payment.ts              # Core payment utilities
├── hooks/
│   └── useX402Payment.ts   # React hook for payment management
└── __tests__/
    └── payment.test.ts     # Unit tests

components/
└── features/
    └── PaymentDemo.tsx     # Payment demonstration component

app/
└── payments/
    └── page.tsx           # Payment demo page
```

## Key Components

### 1. Payment Utilities (`lib/payment.ts`)

Core functions for x402 payment handling:

- `createPaymentClient()` - Creates axios instance with x402 interceptor
- `createPaymentWallet()` - Creates wallet client for payments
- `makePaymentRequest()` - Makes payment-enabled HTTP requests
- `testX402Flow()` - Tests payment flow with demo endpoint
- `checkUSDCBalance()` - Checks USDC balance on Base
- `formatPaymentAmount()` - Formats payment amounts for display

### 2. React Hook (`lib/hooks/useX402Payment.ts`)

React hook that provides:

- Wallet connection status
- USDC balance management
- Payment request handling
- Error state management
- Loading states

### 3. Payment Demo Component (`components/features/PaymentDemo.tsx`)

Interactive UI component featuring:

- Wallet connection status display
- USDC balance checking
- Payment flow testing
- Custom endpoint testing
- Payment result display
- Educational content about x402

## Usage Example

```typescript
import { useX402Payment } from '@/lib/hooks/useX402Payment';

function MyComponent() {
  const {
    isConnected,
    balance,
    makeRequest,
    testPaymentFlow
  } = useX402Payment({
    config: { chain: 'base-sepolia' }
  });

  const handlePayment = async () => {
    const result = await makeRequest('GET', '/protected-endpoint');
    console.log('Payment result:', result);
  };

  return (
    <div>
      <p>Connected: {isConnected}</p>
      <p>Balance: {balance} USDC</p>
      <button onClick={handlePayment}>Make Payment</button>
    </div>
  );
}
```

## Configuration

### Environment Variables

No environment variables are required for basic functionality. The implementation uses:

- Base Sepolia testnet by default
- OnchainKit demo API key
- x402.org demo endpoints for testing

### Network Configuration

The implementation supports:

- **Base Mainnet** (Chain ID: 8453)
- **Base Sepolia** (Chain ID: 84532) - Default for testing

### USDC Contract Addresses

- **Base Mainnet**: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- **Base Sepolia**: Uses mock balance for demo purposes

## Testing

### Unit Tests

Run unit tests with:

```bash
npm test
```

### Manual Testing

1. Navigate to `/payments` page
2. Connect your wallet (must support Base network)
3. Check USDC balance
4. Test payment flow with demo endpoint
5. Try custom endpoints

### Test Endpoints

- **Official Demo**: `https://x402.org/protected`
- **Custom**: Any endpoint that returns 402 Payment Required

## Error Handling

The implementation handles various error scenarios:

- **Wallet not connected**: Clear error message and connection prompt
- **Insufficient balance**: Warning about low USDC balance
- **Network errors**: Detailed error messages with retry options
- **Payment failures**: Specific error codes and descriptions
- **Invalid endpoints**: URL validation and error feedback

## Security Considerations

- Private keys are handled securely through wagmi/viem
- No private keys are stored in the application
- All payments require explicit user confirmation
- Network requests use HTTPS only
- Payment amounts are validated before processing

## Future Enhancements

Potential improvements for production use:

- [ ] Real USDC balance checking with contract calls
- [ ] Support for multiple payment tokens
- [ ] Payment history tracking
- [ ] Advanced error recovery
- [ ] Payment analytics and reporting
- [ ] Integration with more x402-enabled services

## Dependencies

Key packages used:

- `x402-axios@^0.5.1` - x402 protocol implementation
- `wagmi@^2.14.11` - Ethereum React hooks
- `viem@^2.27.2` - TypeScript Ethereum library
- `@coinbase/onchainkit@^0.38.19` - Coinbase onchain toolkit
- `axios@^1.7.9` - HTTP client

## Resources

- [x402 Protocol Documentation](https://docs.cdp.coinbase.com/x402/docs/welcome)
- [x402 GitHub Repository](https://github.com/coinbase/x402)
- [x402 Official Website](https://x402.org)
- [Base Network Documentation](https://docs.base.org)
- [wagmi Documentation](https://wagmi.sh)
