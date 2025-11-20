# WalletConnect Setup Guide

## 🔑 Get Your WalletConnect Project ID

1. **Visit WalletConnect Cloud**
   - Go to: https://cloud.walletconnect.com/

2. **Sign Up or Log In**
   - Create a new account or sign in with your existing account

3. **Create a New Project**
   - Click "Create Project" or "New Project"
   - Enter your project name: "Baby Big Five Spin" (or any name you prefer)
   - Select "App" as the project type

4. **Get Your Project ID**
   - Once created, you'll see your Project ID
   - Copy this ID (it looks like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

5. **Update Environment Variables**
   - Open `.env.local` in your project root
   - Replace `your_project_id_here` with your actual Project ID:
   ```
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
   ```

6. **Restart Your Development Server**
   ```bash
   npm run dev
   ```

## ✅ Testing the Connection

1. Click "Connect Wallet" button
2. Choose your wallet (MetaMask, Trust Wallet, etc.)
3. Approve the connection in your wallet
4. Your wallet address and BBFT balance should appear

## 🌐 Supported Networks

- **BSC Mainnet (Chain ID: 56)**
  - For production use
  - Real BBFT tokens

- **BSC Testnet (Chain ID: 97)**
  - For testing
  - Get test BNB from: https://testnet.bnbchain.org/faucet-smart

## 🔧 Troubleshooting

### "Project ID not found" error
- Make sure you've updated `.env.local` with your actual Project ID
- Restart your dev server after updating environment variables

### Balance not showing
- Ensure you're connected to BSC Mainnet (Chain ID 56)
- Check that you have BBFT tokens in your wallet
- Token address: `0x4b87f578d6fabf381f43bd2197fbb2a877da6ef8`

### Wallet not connecting
- Clear browser cache and try again
- Try a different wallet
- Check if you have the wallet extension installed

## 📱 Supported Wallets

- MetaMask
- Trust Wallet
- Coinbase Wallet
- WalletConnect compatible wallets
- Any injected Web3 wallet

## 🎯 Next Steps

Once connected, you can:
- See your real BBFT balance
- Use the Buy/Sell buttons to trade on PancakeSwap
- (Future) Play the spin game with on-chain verification
