# EIP-3009 — Transfer With Authorization

**Assignment 13 | Blockchain & Smart Contract Development**

## Overview

An implementation of EIP-3009 transfer authorization using ethers.js and the existing USDC smart contract on Ethereum Sepolia.

The token holder signs a transfer authorization off-chain, allowing a separate wallet to submit the transaction and pay the gas fee.

## Technologies

- JavaScript
- Node.js
- ethers.js
- EIP-712
- EIP-3009
- USDC
- Ethereum Sepolia

## Configuration

| Parameter | Value |
|---|---|
| Network | Ethereum Sepolia |
| Chain ID | 11155111 |
| Domain name | USDC |
| Domain version | 2 |
| Transfer amount | 1 USDC |
| Token decimals | 6 |
| Authorization validity | 1 hour |
| Nonce | Random bytes32 |

## USDC Proxy Contract

`0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238`

## Setup

Requires Node.js 20.6 or newer.

```bash
npm install
```

Copy `.env.example` to `.env` and configure the sender's test wallet private key and recipient address.

Generate the transfer authorization:

```bash
npm run sign
```

## Execution

1. Generate the signed transfer authorization.
2. Open the Sepolia USDC contract on Etherscan.
3. Select Write as Proxy.
4. Connect a separate relayer wallet.
5. Open `transferWithAuthorization()` accepting a complete bytes signature.
6. Enter the generated parameters.
7. Submit and confirm the transaction.
8. Verify the recipient's USDC balance.
9. Check that the authorization nonce has been marked as used.

## Wallet Roles

| Wallet | Responsibility |
|---|---|
| Wallet A | USDC holder and authorization signer |
| Wallet B | Relayer and gas fee payer |
| Wallet C | USDC recipient |

## Key Concepts

- Off-chain authorization
- EIP-712 structured data signing
- Gasless transfers for token holders
- Random nonce generation
- Authorization expiration
- Replay protection
- Relayer-based transaction execution

No additional token contract or smart contract deployment is required.

## Security

Private keys must remain local and must never be committed to GitHub. Signed transfer authorizations should only be shared with the intended relayer or submitted directly.

## Author

**Muhammad Sameer**

Blockchain & Smart Contract Development
