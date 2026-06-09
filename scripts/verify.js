const hre = require("hardhat");

/**
 * Programmatic verification script.
 * Run this using: npx hardhat run scripts/verify.js --network sepolia
 */
async function main() {
    // The address where your contract is deployed
    const deployedAddress = "0x0b4FE69aD203db15486D755adb078ADB942A1680";

    console.log(`Verifying contract at ${deployedAddress}...`);

    try {
        await hre.run("verify:verify", {
            address: deployedAddress,
            constructorArguments: [], // No constructor arguments for CertificateNFT
        });
        console.log("Contract verified successfully!");
    } catch (error) {
        if (error.message.toLowerCase().includes("already verified")) {
            console.log("Contract is already verified!");
        } else {
            console.error("Verification failed:", error);
        }
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
