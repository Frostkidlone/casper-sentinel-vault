# Casper Sentinel Vault

Casper Sentinel Vault is a risk-aware liquid staking vault built on the Casper Network.  
It focuses on improving staking safety, transparency, and user confidence through a guardian-protected vault design and clear on-chain metrics.

This project was built as a functional prototype for the **Casper Hackathon 2026** and targets the **Liquid Staking** and **Main** tracks.

---

## 🧠 Problem

While staking is core to Proof-of-Stake networks, users often face:
- Limited transparency into vault behavior
- Risk of unsafe or poorly designed staking contracts
- Lack of safeguards around withdrawals and fund management

These risks reduce user trust and slow adoption of staking products.

---

## 💡 Solution

Casper Sentinel Vault introduces a **guardian-based liquid staking vault** that prioritizes safety and clarity:

- Users can stake CSPR into an on-chain vault
- Vault state and metrics are transparently tracked
- Guardian design concepts allow for future safety controls such as cooldowns and approvals
- A clean dashboard presents staking information in a user-friendly way

The system is intentionally minimal and safe for hackathon evaluation.

---

## 🔐 Smart Contracts

- Written in **Rust** using the **Odra framework**
- Designed for **Casper Testnet**
- Core functionality:
  - Stake CSPR into the vault
  - Track total value locked (TVL) on-chain
  - Foundation for guardian-based withdrawal logic

---

## 🎨 Frontend

- React + TypeScript
- Tailwind CSS
- Classic “already-launched” dashboard UI
- Displays vault status, staking metrics, and guardian mode

---

## 🛠️ Tech Stack

- Rust
- Odra Framework
- Casper Testnet
- WebAssembly (Wasm)
- React
- TypeScript
- Tailwind CSS

---

## 🚧 Project Status

- Functional prototype
- On-chain contract prepared for Casper Testnet deployment
- UI and contract structure ready for further expansion in the Final Round

---

## 🏁 Hackathon Context

This project was submitted to **Casper Hackathon 2026 – Qualification Round**.  
Future work includes enhanced guardian logic, withdrawal cooldowns, and deeper on-chain integrations.

---

## 📄 License

MIT (or hackathon-default)
