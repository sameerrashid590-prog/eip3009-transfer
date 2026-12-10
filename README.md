# EIP-3009 transfer with authorization

## Earlier Sepolia exercise

The original exercise used Sepolia USDC. The holder signed a typed transfer authorization, a separate relayer submitted it through the USDC proxy and the receiver received the tokens. The transaction link below belongs to that USDC exercise.

## Separate practice implementation

AuthorizedToken.sol is a locally deployable practice token created later. Follow the instructions below to exercise its signature flow.

This practice token implements the transferWithAuthorization flow. The holder signs the recipient, amount, time window and nonce. A relayer submits the transfer and pays gas. Run `forge test` to see the relayed transfer and duplicate-nonce rejection.

## Origin

Reconstructed practice assignment prepared from the bootcamp topic list. This version has no recorded testnet deployment.

## Build

From this folder run `npm install` and `forge build` with Node.js and Foundry installed. Use a local chain for practice.

The earlier hands-on exercise used Sepolia USDC. Its [transaction record](https://sepolia.etherscan.io/tx/0xbbce0b84e1ac4ccabb374e14c8457816c57d8d191cdb5690583cf6abb90ae5ce) is separate from the local practice token.
