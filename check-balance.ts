import {
  Connection,
  clusterApiUrl,
  PublicKey
} from "@solana/web3.js";

const connection = new Connection(clusterApiUrl("devnet"), "confirmed");

const publicKey = new PublicKey("FXdqk2MsESm8yfR3tGjGKrVs3pqBKyCvBZm2i3gEQvYy");

const balance = await connection.getBalance(publicKey);

console.log("Your wallet balance in SOL:", balance / 1_000_000_000);