const hre = require("hardhat");

async function main() {
  console.log("Deploying CertificateNFT contract...");

  // Get the contract factory
  const CertificateNFT = await hre.ethers.getContractFactory("CertificateNFT");

  // Deploy the contract
  const certificateNFT = await CertificateNFT.deploy();

  // Wait for the deployment to finish
  await certificateNFT.waitForDeployment();

  const address = await certificateNFT.getAddress();

  console.log("CertificateNFT deployed to:", address);
  console.log("Save this address for your frontend interaction!");
}

// Standard Hardhat pattern to handle errors
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
