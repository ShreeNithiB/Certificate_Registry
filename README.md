# Decentralized Digital Certificate System (CertiChain)

A complete dApp for educational institutes to issue, verify, and transfer digital certificates as unique ERC-721 NFTs on the Ethereum blockchain.

## Project Structure
- **/contracts**: `CertificateNFT.sol` (Solidity smart contract)
- **/scripts**: Deployment and metadata generation scripts
- **/frontend**: React + Vite + Ethers.js user interface
- **.env.example**: Template for environment variables

---

## 1. Prerequisites
- [Node.js](https://nodejs.org/) installed
- [MetaMask](https://metamask.io/) browser extension
- [Alchemy](https://www.alchemy.com/) account for Sepolia RPC
- [Pinata](https://www.pinata.cloud/) account for IPFS hosting

---

## 2. Smart Contract Setup & Deployment

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Configure Environment**:
    Create a `.env` file from `.env.example` and add your keys:
    ```bash
    SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
    PRIVATE_KEY=YOUR_METAMASK_PRIVATE_KEY
    ```

3.  **Compile the contract**:
    ```bash
    npx hardhat compile
    ```

4.  **Deploy to Sepolia**:
    ```bash
    npx hardhat run scripts/deploy.js --network sepolia
    ```
    *Copy the deployed contract address from the terminal.*

---

## 3. Frontend Setup

1.  **Configure Contract Address**:
    Open `frontend/src/ContractConstants.js` and paste your deployed address:
    ```javascript
    export const CONTRACT_ADDRESS = "0xYourDeployedAddressHere";
    ```

2.  **Install frontend dependencies**:
    ```bash
    cd frontend
    npm install
    ```

3.  **Run the dApp**:
    ```bash
    npm run dev
    ```
    Open `http://localhost:5173` in your browser.

---

## 4. How to Use

### A. IPFS Metadata (Pinata)
1.  Upload a certificate image to Pinata and get the CID.
2.  Use `scripts/generateMetadata.js` to create your JSON metadata.
3.  Upload the JSON to Pinata and get the "Metadata URL" (e.g., `ipfs://Qm...`).

### B. Minting
1.  Open the dApp and connect MetaMask.
2.  Paste the student's wallet address.
3.  Enter a unique Token ID (e.g., `101`).
4.  Paste the IPFS Metadata URL.
5.  Click **Issue Certificate**.

### C. Verification
1.  Enter the Token ID in the "Verify & View" section.
2.  Click **Verify Identity** to see owner details and certificate metadata.

---

## 5. Viva Preparation (Key Concepts)
- **ERC-721**: The standard for Non-Fungible Tokens (NFTs). Each certificate is unique.
- **ERC721URIStorage**: An extension that allows storing a link to external metadata (IPFS) for each token.
- **IPFS (Pinata)**: Distributed storage used to store large data (like images and JSON) off-chain, while the CID (link) is stored on-chain.
- **Ownership**: The blockchain provides an immutable record of who owns which certificate.
- **Hardhat**: A development environment for Ethereum software.
- **Ethers.js**: A library that allows the frontend to interact with the Ethereum blockchain via MetaMask.
---

## 6. Smart Contract Verification (Etherscan)

To make your contract code public and trusted on Etherscan, follow these steps:

1.  **Get an Etherscan API Key**:
    - Create an account at [etherscan.io](https://etherscan.io/).
    - Generate an API Key from the dashboard.

2.  **Add to .env**:
    ```env
    ETHERSCAN_API_KEY=YOUR_KEY_HERE
    ```

3.  **Run Verification Command**:
    ```bash
    npx hardhat verify --network sepolia 0x0b4FE69aD203db15486D755adb078ADB942A1680
    ```

    *Alternatively, use the script*:
    ```bash
    npx hardhat run scripts/verify.js --network sepolia
    ```

### Common Verification Errors:
- **"Already Verified"**: No action needed!
- **"Contract does not exist"**: Wait 1-2 minutes after deployment for Etherscan to index the contract.
- **"Invalid API Key"**: Check your `ETHERSCAN_API_KEY` in `.env`.
- **"Bytecode mismatch"**: Ensure you haven't changed the Solidity code or optimizer settings since deployment.
