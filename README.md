# Track-05 — Building eKYC Component for Web3 dApps

## Introduction

This project provides a **React UI component (KycForm)** for **electronic Know Your Customer (eKYC)** in Web3 applications. It allows users to:

1. Connect their blockchain wallet (MetaMask, WalletConnect, etc.) via **Reown AppKit**
2. Enter personal information (full name, ID/Passport number)
3. Upload a portrait photo
4. Submit data to a backend for **OCR (Optical Character Recognition)** and **Face ID verification**
5. Receive a **Verifiable Credential (VC)** that can be stored **on-chain** for immutability

**Use cases:** Account registration, user verification for DeFi, NFT marketplaces, tokenized asset platforms, and other dApps that require KYC.

> ⚠️ **Note:** This repository covers only the **frontend UI**. You must integrate a backend (OCR, Face Recognition, VC generation) and smart contract for complete functionality.

---

## System Requirements

- **Node.js** >= 18.x
- **Package Manager**: Yarn or npm
- **Reown Project ID** (WalletConnect/AppKit)
- **Backend service** (Node.js/Express, Python/Django, etc.) for eKYC processing
- **OCR & Face Recognition API** (Google Vision, AWS Rekognition, or open-source like Tesseract.js)

---

## Project Structure

```
frontend/
├── app/
│   ├── kyc/page.tsx         # Main KycForm component
│   ├── layout.tsx           # Root layout + AppKit provider
│   └── globals.css
├── components/
│   └── KycForm.tsx          # KYC UI form logic
├── lib/
│   └── api.ts               # API helper functions
└── .env.local               # Environment variables
```

### Backend (Suggested)

```
backend/
├── src/
│   ├── controllers/kycController.js
│   ├── services/
│   │   ├── ocrService.js
│   │   ├── faceRecognitionService.js
│   │   └── vcService.js
│   ├── models/kycModel.js
│   └── routes/kycRoutes.js
├── uploads/
└── package.json
```

---

## Smart Contract (Example: VC Storage)

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract VCStorage {
    mapping(address => string) public userCredentials;
    mapping(address => bool) public isVerified;

    event KycVerified(address indexed user, string vcHash);

    function storeVCHash(string memory _vcHash) external {
        userCredentials[msg.sender] = _vcHash;
        isVerified[msg.sender] = true;
        emit KycVerified(msg.sender, _vcHash);
    }

    function getVCHash(address user) external view returns (string memory) {
        return userCredentials[user];
    }
}
```

---

## Installation & Setup

### 1. Create Next.js Project

```bash
npx create-next-app@latest kyc-dapp
cd kyc-dapp
```

### 2. Install Dependencies

```bash
npm install @reown/appkit @reown/appkit-adapters-wagmi wagmi viem
npx shadcn-ui@latest init
npx shadcn-ui@latest add button
npm install -D @types/node typescript
```

### 3. Configure Environment

**`.env.local`**

```
NEXT_PUBLIC_REOWN_PROJECT_ID=your_reown_project_id
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### 4. Wrap Providers in `layout.tsx`

```tsx
import { AppKit } from "@/context/appkit";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppKit>{children}</AppKit>
      </body>
    </html>
  );
}
```

### 5. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

---

## API Integration

`lib/api.ts`

```ts
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export async function submitKycData(formData: FormData, walletAddress: string) {
  const data = new FormData();
  data.append("walletAddress", walletAddress);
  data.append("name", formData.get("name") as string);
  data.append("idNumber", formData.get("idNumber") as string);
  if (formData.get("photo")) {
    data.append("photo", formData.get("photo") as File);
  }

  const response = await fetch(`${API_URL}/kyc/submit`, {
    method: "POST",
    body: data,
  });

  if (!response.ok) throw new Error("Failed to submit KYC data");
  return response.json();
}
```

---

## Common Issues

| Issue                                | Cause                        | Fix                                  |
| ------------------------------------ | ---------------------------- | ------------------------------------ |
| `Cannot read property 'getProvider'` | AppKit not configured        | Check provider wrapper & `projectId` |
| `Failed to fetch`                    | Backend not running          | Start backend on port `3001`         |
| `File too large`                     | Upload > limit               | Increase Multer config / compress    |
| `CORS error`                         | Cross-origin request blocked | Enable CORS in backend               |

---

## Security & Compliance

- Store only **VC hashes on-chain** (not raw personal data)
- Ensure compliance with **KYC/AML** regulations
- Add **Zero-Knowledge Proofs** for privacy-preserving verification
- Audit smart contracts before mainnet deployment

---

## License

MIT License
