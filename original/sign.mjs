import { ethers } from "ethers";
import "dotenv/config";

// Sepolia USDC contract
const USDC = "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238";

// Wallet A — Sender
const SENDER = "0x3faDD82eA45ea58B779D2A381B49F5D570E600b4";

// Wallet C — Recipient
const RECIPIENT = "0xEf13B01B982fF3c9Aa5A27a50779620f7d6cFC4A";

// Load private key securely from .env
if (!process.env.PRIVATE_KEY) {
  throw new Error("PRIVATE_KEY missing from .env");
}

const wallet = new ethers.Wallet(process.env.PRIVATE_KEY);

// Make sure the private key belongs to Wallet A
if (wallet.address.toLowerCase() !== SENDER.toLowerCase()) {
  throw new Error("Wrong private key! Use Wallet A.");
}

// EIP-712 domain
const domain = {
  name: "USDC",
  version: "2",
  chainId: 11155111,
  verifyingContract: USDC
};

// Compare with USDC contract's domain separator
const actualSeparator =
  "0xb90e5057db141a932946e64d09ccb7ffc9b00bd79fec26f698d29af0c83320a6";

const calculatedSeparator = ethers.TypedDataEncoder.hashDomain(domain);

if (calculatedSeparator.toLowerCase() !== actualSeparator.toLowerCase()) {
  throw new Error(
    `EIP-712 domain mismatch!\nCalculated: ${calculatedSeparator}\nContract: ${actualSeparator}`
  );
}

// EIP-3009 structure
const types = {
  TransferWithAuthorization: [
    { name: "from", type: "address" },
    { name: "to", type: "address" },
    { name: "value", type: "uint256" },
    { name: "validAfter", type: "uint256" },
    { name: "validBefore", type: "uint256" },
    { name: "nonce", type: "bytes32" }
  ]
};

// Authorize transfer of 1 USDC
const message = {
  from: wallet.address,
  to: RECIPIENT,
  value: 1_000_000n,
  validAfter: 0,
  validBefore: Math.floor(Date.now() / 1000) + 3600,
  nonce: ethers.hexlify(ethers.randomBytes(32))
};

// Sign with Wallet A
const signature = await wallet.signTypedData(domain, types, message);

// Verify signer
const recovered = ethers.verifyTypedData(
  domain,
  types,
  message,
  signature
);

if (recovered.toLowerCase() !== SENDER.toLowerCase()) {
  throw new Error("Signature verification failed");
}

// Etherscan transferWithAuthorization parameters
console.log(JSON.stringify({
  from: message.from,
  to: message.to,
  value: message.value.toString(),
  validAfter: message.validAfter,
  validBefore: message.validBefore,
  nonce: message.nonce,
  signature
}, null, 2));
