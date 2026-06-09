/**
 * This script demonstrates how to generate a JSON metadata file for a certificate.
 * You can then upload this JSON and the certificate image to Pinata (IPFS).
 * 
 * Requirement 2: JSON metadata including student name, course, year, description, image.
 */

const fs = require('fs');

function generateMetadata(studentName, course, year, description, imageIPFSUrl) {
    const metadata = {
        name: `Certificate of Completion - ${studentName}`,
        description: description || `This certificate is awarded to ${studentName} for completing the ${course} course in ${year}.`,
        image: imageIPFSUrl, // The IPFS URL for the certificate image
        attributes: [
            {
                trait_type: "Student Name",
                value: studentName
            },
            {
                trait_type: "Course",
                value: course
            },
            {
                trait_type: "Year",
                value: year
            }
        ]
    };

    const fileName = `metadata_${studentName.replace(/\s+/g, '_')}.json`;
    fs.writeFileSync(fileName, JSON.stringify(metadata, null, 2));
    
    console.log(`Metadata generated: ${fileName}`);
    console.log("Next Steps:");
    console.log("1. Upload your certificate image to Pinata.");
    console.log("2. Use the Image CID/URL in this script to generate metadata.");
    console.log("3. Upload this generated JSON to Pinata.");
    console.log("4. Use the resulting JSON CID/URL as 'tokenURI' in the dApp.");
}

// Example usage:
// generateMetadata("Alice Johnson", "Blockchain Development", "2024", "Outstanding performance in Solidity.", "ipfs://Qm...");

console.log("Run this script using 'node scripts/generateMetadata.js' after editing the sample data.");
