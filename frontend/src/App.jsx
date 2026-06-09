import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from './ContractConstants';
import './App.css';

function App() {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Form States
  const [mintData, setMintData] = useState({ student: '', tokenId: '', metadataUrl: '' });
  const [viewTokenId, setViewTokenId] = useState('');
  const [certDetails, setCertDetails] = useState(null);
  const [transferData, setTransferData] = useState({ tokenId: '', receiver: '' });

  useEffect(() => {
    connectWallet(true); // Attempt silent connection
  }, []);

  const connectWallet = async (silent = false) => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ 
          method: silent ? 'eth_accounts' : 'eth_requestAccounts' 
        });
        
        if (accounts.length > 0) {
          const tempProvider = new ethers.BrowserProvider(window.ethereum);
          const tempSigner = await tempProvider.getSigner();
          const tempContract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, tempSigner);

          setAccount(accounts[0]);
          setProvider(tempProvider);
          setSigner(tempSigner);
          setContract(tempContract);
          
          if (!silent) showMessage('Connected Successfully!', 'success');
        }
      } catch (err) {
        if (!silent) showMessage('Connection failed: ' + err.message, 'error');
      }
    } else {
      if (!silent) showMessage('Please install MetaMask!', 'error');
    }
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const handleMint = async (e) => {
    e.preventDefault();
    if (!contract) return showMessage('Connect wallet first!', 'error');
    setLoading(true);
    try {
      const tx = await contract.mintNFT(mintData.student, mintData.tokenId, mintData.metadataUrl);
      showMessage('Minting Transaction Sent. Waiting for confirmation...', 'info');
      await tx.wait();
      showMessage('Certificate Minted Successfully!', 'success');
      setMintData({ student: '', tokenId: '', metadataUrl: '' });
    } catch (err) {
      showMessage('Minting failed: ' + err.reason || err.message, 'error');
    }
    setLoading(false);
  };

  const handleView = async (e) => {
    e.preventDefault();
    if (!contract) return showMessage('Connect wallet first!', 'error');
    setLoading(true);
    try {
      const details = await contract.getNFTDetails(viewTokenId);
      let metadata = { name: 'Unknown', course: 'Unknown', year: 'Unknown', description: 'No data', image: '' };
      
      try {
        const response = await fetch(details.metadataURI.replace('ipfs://', 'https://gateway.pinata.cloud/ipfs/'));
        metadata = await response.json();
      } catch (fetchErr) {
        console.error("Metadata fetch error:", fetchErr);
      }

      setCertDetails({
        owner: details.owner,
        metadataURI: details.metadataURI,
        ...metadata
      });
      showMessage('Certificate details loaded!', 'success');
    } catch (err) {
      showMessage('Fetch failed: ' + (err.reason || 'Invalid ID'), 'error');
      setCertDetails(null);
    }
    setLoading(false);
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    if (!contract) return showMessage('Connect wallet first!', 'error');
    setLoading(true);
    try {
      const tx = await contract.transferNFT(transferData.receiver, transferData.tokenId);
      showMessage('Transfer pending...', 'info');
      await tx.wait();
      showMessage('Certificate Transferred!', 'success');
      setTransferData({ tokenId: '', receiver: '' });
    } catch (err) {
      showMessage('Transfer failed: ' + (err.reason || err.message), 'error');
    }
    setLoading(false);
  };

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="logo">
          <span className="logo-icon">📜</span>
          <h1>CertiChain</h1>
        </div>
        <button onClick={() => connectWallet()} className={`connect-btn ${account ? 'connected' : ''}`}>
          {account ? `${account.slice(0, 6)}...${account.slice(-4)}` : 'Connect MetaMask'}
        </button>
      </header>

      {message.text && (
        <div className={`toast ${message.type}`}>
          {message.text}
        </div>
      )}

      <main className="content">
        <section className="hero">
          <h2>Secure Education on Blockchain</h2>
          <p>Issue, verify, and transfer academic records as unique digital assets.</p>
        </section>

        <div className="grid">
          {/* Mint Section */}
          <div className="card glass">
            <h3>Mint Certificate</h3>
            <form onSubmit={handleMint}>
              <div className="input-group">
                <label>Student Wallet Address</label>
                <input 
                  type="text" 
                  placeholder="0x..." 
                  value={mintData.student} 
                  onChange={(e) => setMintData({...mintData, student: e.target.value})}
                  required
                />
              </div>
              <div className="input-group">
                <label>Token ID (Unique #)</label>
                <input 
                  type="number" 
                  placeholder="101" 
                  value={mintData.tokenId} 
                  onChange={(e) => setMintData({...mintData, tokenId: e.target.value})}
                  required
                />
              </div>
              <div className="input-group">
                <label>IPFS Metadata URL</label>
                <input 
                  type="text" 
                  placeholder="ipfs://..." 
                  value={mintData.metadataUrl} 
                  onChange={(e) => setMintData({...mintData, metadataUrl: e.target.value})}
                  required
                />
              </div>
              <button type="submit" disabled={loading} className="primary-btn">
                {loading ? 'Processing...' : 'Issue Certificate'}
              </button>
            </form>
          </div>

          {/* View Section */}
          <div className="card glass">
            <h3>Verify & View</h3>
            <form onSubmit={handleView}>
              <div className="input-group">
                <label>Certificate Token ID</label>
                <input 
                  type="number" 
                  placeholder="101" 
                  value={viewTokenId} 
                  onChange={(e) => setViewTokenId(e.target.value)}
                  required
                />
              </div>
              <button type="submit" disabled={loading} className="secondary-btn">
                Verify Identity
              </button>
            </form>

            {certDetails && (
              <div className="details-box slide-up">
                <h4>Certificate Found!</h4>
                <div className="cert-preview">
                  {certDetails.image && <img src={certDetails.image.replace('ipfs://', 'https://gateway.pinata.cloud/ipfs/')} alt="NFT" />}
                  <div className="cert-info">
                    <p><strong>Student:</strong> {certDetails.name}</p>
                    <p><strong>Course:</strong> {certDetails.course} ({certDetails.year})</p>
                    <p><strong>Owner:</strong> <span className="addr">{certDetails.owner.slice(0,10)}...</span></p>
                    <a href={certDetails.metadataURI.replace('ipfs://', 'https://gateway.pinata.cloud/ipfs/')} target="_blank">View Raw Metadata</a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Transfer Section */}
          <div className="card glass">
            <h3>Transfer Ownership</h3>
            <form onSubmit={handleTransfer}>
              <div className="input-group">
                <label>Token ID</label>
                <input 
                  type="number" 
                  value={transferData.tokenId} 
                  onChange={(e) => setTransferData({...transferData, tokenId: e.target.value})}
                  required
                />
              </div>
              <div className="input-group">
                <label>Receiver Wallet</label>
                <input 
                  type="text" 
                  placeholder="0x..." 
                  value={transferData.receiver} 
                  onChange={(e) => setTransferData({...transferData, receiver: e.target.value})}
                  required
                />
              </div>
              <button type="submit" disabled={loading} className="danger-btn">
                Transfer Asset
              </button>
            </form>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>© 2026 CertiChain System | Powered by Ethereum & Sepolia</p>
      </footer>
    </div>
  );
}

export default App;
