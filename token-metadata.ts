import "dotenv/config";
import { getKeypairFromEnvironment, getExplorerLink } from "@solana-developers/helpers";
import { Connection, clusterApiUrl, PublicKey, Transaction, sendAndConfirmTransaction } from "@solana/web3.js";
import { createCreateMetadataAccountV3Instruction } from "@metaplex-foundation/mpl-token-metadata";

// ---------------------------
// 1️⃣ Connect to Devnet & load wallet
// ---------------------------
const connection = new Connection(clusterApiUrl("devnet"));
const user = getKeypairFromEnvironment("SECRET_KEY");
console.log(`✅ Successfully loaded keypair: ${user.publicKey.toBase58()}`);

// ---------------------------
// 2️⃣ Token Metadata Program (fixed)
// ---------------------------
const TOKEN_METADATA_PROGRAM_ID = new PublicKey(
  "metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s"
);

// ---------------------------
// 3️⃣ Your Token Mint (from previous step)
// ---------------------------
const tokenMintAccount = new PublicKey(
  "8JQyZwkkbb8uYJvCJeCnMsSnVP8pwHhua17PYE9auvNF"
);

// ---------------------------
// 4️⃣ Metadata Content
// Use a real or placeholder JSON for uri
// ---------------------------
const metadataData = {
  name: "BlockBwoii Token", // <= Your token name
  symbol: "BBT",            // <= Short symbol
  uri: "https://raw.githubusercontent.com/BlockBwoii/placeholder/main/blockbwoii.json", // <= must be non-empty JSON
  sellerFeeBasisPoints: 0,
  creators: null,
  collection: null,
  uses: null,
};

// ---------------------------
// 5️⃣ Derive Metadata PDA
// ---------------------------
const [metadataPDA] = PublicKey.findProgramAddressSync(
  [
    Buffer.from("metadata"),
    TOKEN_METADATA_PROGRAM_ID.toBuffer(),
    tokenMintAccount.toBuffer(),
  ],
  TOKEN_METADATA_PROGRAM_ID
);

// ---------------------------
// 6️⃣ Build transaction
// ---------------------------
const transaction = new Transaction();

const createMetadataInstruction = createCreateMetadataAccountV3Instruction(
  {
    metadata: metadataPDA,
    mint: tokenMintAccount,
    mintAuthority: user.publicKey,
    payer: user.publicKey,
    updateAuthority: user.publicKey,
  },
  {
    createMetadataAccountArgsV3: {
      data: metadataData,
      isMutable: true,
      collectionDetails: null,
    },
  }
);

transaction.add(createMetadataInstruction);

// ---------------------------
// 7️⃣ Send & confirm transaction
// ---------------------------
const signature = await sendAndConfirmTransaction(connection, transaction, [user]);

console.log(
  `✅ Transaction confirmed! Explorer link: ${getExplorerLink(
    "transaction",
    signature,
    "devnet"
  )}`
);

console.log(
  `✅ Token Mint Explorer link: ${getExplorerLink(
    "address",
    tokenMintAccount.toString(),
    "devnet"
  )}`
);