require("dotenv").config();
const { ethers } = require("ethers");

const provider = new ethers.JsonRpcProvider(process.env.POLYGON_RPC);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

const ERC20_ABI = [
  "function balanceOf(address) view returns (uint256)",
  "function transfer(address,uint256) returns (bool)"
];

const token = new ethers.Contract(
  process.env.TOKEN_ADDRESS,
  ERC20_ABI,
  wallet
);

const DEST = process.env.DESTINATION_WALLET;
const DECIMALS = Number(process.env.TOKEN_DECIMALS);

(async () => {
  try {
    const balance = await token.balanceOf(wallet.address);

    if (balance > 0n) {
      console.log("💰 Balance found:",
        ethers.formatUnits(balance, DECIMALS)
      );

      const tx = await token.transfer(DEST, balance, {
        gasLimit: 120000
      });

      console.log("🚀 Sent:", tx.hash);
      await tx.wait();
    } else {
      console.log("ℹ️ No balance");
    }
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
})();
