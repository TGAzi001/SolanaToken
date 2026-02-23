import { Connection, PublicKey, clusterApiUrl, LAMPORTS_PER_SOL } from "@solana/web3.js";

const suppliedPublickey = process.argv[2];

if (!suppliedPublickey) {
  throw new Error("Provide a public key");
}

const connection = new Connection(clusterApiUrl("devnet"), "confirmed");
const publicKey = new PublicKey(suppliedPublickey);

console.log("Requesting airdrop...");

// 1️⃣ Request Airdrop
const airdropSignature = await connection.requestAirdrop(
  publicKey,
  1 * LAMPORTS_PER_SOL
);

// 2️⃣ Confirm Transaction
await connection.confirmTransaction(airdropSignature);

console.log("Airdrop confirmed ✅");

// 3️⃣ Check Balance
const balanceLamports = await connection.getBalance(publicKey);
const balanceInSol = balanceLamports / LAMPORTS_PER_SOL;

console.log(`Balance: ${balanceInSol} SOL`);