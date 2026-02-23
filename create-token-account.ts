import "dotenv/config"
import { getKeypairFromEnvironment, getExplorerLink } from "@solana-developers/helpers";
import { Connection, clusterApiUrl, PublicKey } from "@solana/web3.js";
import { getOrCreateAssociatedTokenAccount } from "@solana/spl-token";


const connection = new Connection(clusterApiUrl("devnet"), "confirmed");
const user = getKeypairFromEnvironment("SECRET_KEY");
console.log(`Successfully loaded our keypair securely, Our publick key is : ${user.publicKey.toBase58()}` );

// Subtitute in your token mint account from create-token-mint.ts
const tokenMintAccount = new PublicKey("1SZrRZnkzZGJqNvvifQMZVrC5ZzjVWarVF2AZHkCjsr")

const recipient = user.publicKey;
 
try {
  const tokenAccount = await getOrCreateAssociatedTokenAccount(
      connection,
      user,
      tokenMintAccount,
      recipient
  );

  console.log(`Token account: ${tokenAccount.address.toBase58()}`);

  const mintInfo = await connection.getAccountInfo(tokenMintAccount);
console.log("Mint info exists:", mintInfo !== null);

} catch (error) {
  console.error("Error creating token account:", error);
}