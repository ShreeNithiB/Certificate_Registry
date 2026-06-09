// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

// Importing OpenZeppelin's standard for ERC721 (NFTs) with URI storage capability.
// URI storage allows us to link external metadata (like student name, course, etc.) to each NFT.
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title CertificateNFT
 * @dev This contract implements a digital certificate system using the ERC-721 NFT standard.
 * Each certificate is a unique token on the blockchain.
 */
contract CertificateNFT is ERC721URIStorage, Ownable {
    
    // Mapping to keep track of existing tokens to prevent duplicates
    mapping(uint256 => bool) private _tokenExists;

    /**
     * @dev Constructor initializes the NFT with a Name and Symbol.
     * Name: "CertificateNFT", Symbol: "CERT"
     */
    constructor() ERC721("CertificateNFT", "CERT") Ownable(msg.sender) {}

    /**
     * @dev Function to mint a new digital certificate as an NFT.
     * @param to The wallet address of the student receiving the certificate.
     * @param tokenId A unique identification number for the certificate.
     * @param tokenURI The IPFS link containing the certificate's metadata (JSON).
     */
    function mintNFT(address to, uint256 tokenId, string memory tokenURI) public onlyOwner {
        // Requirement: Ensure the token ID does not already exist
        require(!_tokenExists[tokenId], "Error: Token ID already exists. Each certificate must be unique.");
        
        // Mint the NFT to the student's address
        _safeMint(to, tokenId);
        
        // Set the metadata URI (the link to the student's certificate details on IPFS)
        _setTokenURI(tokenId, tokenURI);
        
        // Mark this token ID as used
        _tokenExists[tokenId] = true;
    }

    /**
     * @dev Returns the details of a specific certificate.
     * @param tokenId The unique ID of the certificate.
     * @return owner The address of the student who owns the certificate.
     * @return metadataURI The link to the certificate's metadata on IPFS.
     */
    function getNFTDetails(uint256 tokenId) public view returns (address owner, string memory metadataURI) {
        require(_tokenExists[tokenId], "Error: Certificate does not exist.");
        
        owner = ownerOf(tokenId);
        metadataURI = tokenURI(tokenId);
    }

    /**
     * @dev Transfers a certificate from the current owner to a new address.
     * Only the actual owner of the NFT or an authorized operator can call this.
     * @param to The address of the new owner.
     * @param tokenId The ID of the certificate to be transferred.
     */
    function transferNFT(address to, uint256 tokenId) public {
        // The ERC721 'transferFrom' method handles the ownership check automatically.
        // It ensures only the owner or an approved address can transfer.
        safeTransferFrom(msg.sender, to, tokenId);
    }

    /**
     * @dev Internal function to check if a token exists.
     * Overriding for visibility across the contract.
     */
    function exists(uint256 tokenId) public view returns (bool) {
        return _tokenExists[tokenId];
    }
}
