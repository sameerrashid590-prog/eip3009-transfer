import { ethers } from "ethers";

const wallet = new ethers.Wallet(process.env.PRIVATE_KEY);

const domain = {
    name: "USDC",
    version: "2",
    chainId: 11155111,
    verifyingContract: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238"
};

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

const message = {
    from: wallet.address,
    to: process.env.RECIPIENT_ADDRESS,
    value: 1000000,
    validAfter: 0,
    validBefore: Math.floor(Date.now() / 1000) + 3600,
    nonce: ethers.hexlify(ethers.randomBytes(32))
};

const signature = await wallet.signTypedData(
    domain,
    types,
    message
);

console.log("from:", message.from);
console.log("to:", message.to);
console.log("value:", message.value);
console.log("validAfter:", message.validAfter);
console.log("validBefore:", message.validBefore);
console.log("nonce:", message.nonce);
console.log("signature:", signature);
