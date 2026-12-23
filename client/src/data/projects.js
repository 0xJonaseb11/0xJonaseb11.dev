import payments from "../media/payments.svg";

// The first three entries are featured. IDs preserve previously shared project links.
export const projects = [
  {
    slug: "nikopay", cover: payments, name: "NikoPay", year: 2026,
    summary: "Mobile money payouts from a stablecoin balance.",
    role: "Full-stack software engineer",
    stack: "Next.js, TypeScript, Supabase, Viem",
    story: [
      "NikoPay lets someone pay from a stablecoin wallet while the recipient receives local currency through mobile money.",
      "I build the payment and receipt screens. On the backend I match deposits to payment requests and track each payout until the provider confirms its status.",
    ],
    images: ["NikoPay’s payment preview for sending USDT or USDC to a mobile money account in Rwanda"],
    url: "https://nikopay.to/",
  },
  {
    id: 5, slug: "tarsier", name: "Tarsier Safaris", year: "2025–26",
    summary: "Safari planning and booking across East Africa.",
    role: "Software engineering lead",
    stack: "Next.js, TypeScript, Tailwind CSS",
    story: [
      "Travelers planning an East African safari need to compare seasons, trip length and costs across multiple countries. I built a site for exploring itineraries in Rwanda, Uganda, Kenya and Tanzania.",
      "I worked on destination guides and package filters, then built itinerary tools for the operations team to manage reservations and guest details after a traveler picks a tour.",
    ],
    images: ["Tarsier Safaris homepage", "Attractions by destination", "Safari packages with pricing and duration"],
    url: "https://tarsiersafaris.com/",
  },
  {
    slug: "vtrust", name: "VTrust Africa", year: "2026–present",
    summary: "Fractional ownership of real assets on Stellar.",
    role: "Blockchain engineer",
    stack: "Rust, Soroban SDK, Stellar, TypeScript",
    story: [
      "VTrust Africa is in early access. The platform lets owners list hotels, farms and other assets for review. Verified investors can buy shares in approved listings with USDC on Stellar.",
      "I write Soroban smart contracts in Rust to register assets, record share purchases and distribute dividends.",
      "An investor might sell shares before claiming a dividend. I wrote tests to check that the payout still reflects the shares they held on the deposit date.",
    ],
    images: ["VTrust Africa’s early-access listing for Nyamata Palast Rock Hotel in Rwanda"],
    url: "https://vtrust.africa/",
  },
  {
    slug: "playhold", name: "PlayHold",
    summary: "USDC escrow for game items and services on Base.",
    role: "Web3 developer",
    stack: "Solidity, Base, Next.js, TypeScript, Wagmi, Viem",
    story: [
      "On PlayHold, a buyer and seller agree on the details of a game item or service in chat. The buyer funds escrow with USDC on Base and releases payment after delivery.",
      "I connected the order screen to the escrow contract. Buyers can see when they’ve funded an order and when the seller has received payment. If there’s a dispute, the order keeps the conversation and delivery evidence together.",
    ],
    images: ["PlayHold’s marketplace for game assets with USDC escrow"],
    url: "https://playhold.io/",
  },
  {
    id: 6, slug: "web3-mates", name: "Web3 Mates", year: "2025–present",
    summary: "Hackathons and mentorship for African developers.",
    role: "Lead blockchain developer and senior technical support engineer",
    stack: "Next.js, TypeScript, Tailwind CSS",
    story: [
      "I built the hackathon registration and mentorship pages for Web3 Mates. Developers can register for events such as the ETH Rwanda Hackathon or apply for mentorship. Experienced developers can sign up to mentor a team.",
      "I also help teams use Viem and Wagmi to connect wallets and troubleshoot contract deployments.",
    ],
    images: ["Web3 Mates homepage", "ETH Rwanda Hackathon registration", "Upcoming events and workshops"],
    url: "https://web3mates.com/",
  },
  {
    id: 11, slug: "parking", name: "WePark", year: 2024,
    summary: "Parking memberships and a simulator on the Lisk testnet.",
    role: "Full-stack developer", stack: "Next.js, TypeScript, ethers.js, Lisk Sepolia",
    story: [
      "I worked on WePark, a shared parking network where owners register spaces and drivers join through a membership. The prototype represents spaces and memberships as NFTs on Lisk Sepolia.",
      "The simulator pairs a map of the parking lot with a transaction log. You can add a car and see its space number, membership ID and arrival time.",
    ],
    url: "https://github.com/0xJonaseb11/lisk-parknetworkv2", link: "View source on GitHub",
    images: ["Parking network homepage", "Parking simulator with space availability"],
  },
  {
    id: 7, slug: "stone-proof", name: "Stone Proof Labs", year: "2025–26",
    summary: "Tracking mineral shipments as they change hands.",
    role: "Co-founder and lead blockchain developer",
    stack: "Solidity, Hardhat, Base Sepolia, Next.js, IPFS",
    story: [
      "A shipment can pass through miners, refiners and traders before it reaches a buyer. I worked on a way to keep that chain of custody visible as each batch changed hands.",
      "I wrote smart contracts that record transfers against a batch identifier. The dashboard separates completed transfers from pending ones and gives each participant a place to flag a disputed shipment.",
    ],
    images: ["Mineral traceability platform", "Transaction overview with pending transfers", "Disputes in the miner workspace"],
    url: "https://www.linkedin.com/company/stone-proof-labs/", link: "Company on LinkedIn",
  },
  {
    id: 8, slug: "digicert", name: "Digicert", year: "2025–26",
    summary: "Managing inspections and verifying business certificates.",
    role: "Full-stack developer", stack: "Solidity, Next.js, TypeScript",
    story: [
      "I built a portal where businesses apply for certification and track inspections. Certifiers review applications while auditors check inspection reports and supporting evidence.",
      "I connected the portal to Solidity contracts so a verifier can check a certificate against its onchain record.",
    ],
    images: ["Administration dashboard", "Certificate workflow"],
  },
];
