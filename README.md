# Pix to USDC starter (Next.js)

A Next.js app that lets a Brazilian user deposit reais with Pix and receive USDC in their own wallet, then withdraw USDC back to a Pix key. It runs on the [Notus API](https://notus.team) through [`@notus-api/sdk`](https://www.npmjs.com/package/@notus-api/sdk).

What it covers, in the order the user goes through it:

1. **Wallet.** A self-custodial smart wallet (ERC-4337) on Polygon, registered from the user's signer key. Notus never holds the key.
2. **KYC.** Name, birth date, CPF, a document photo and a liveness check, once per user. The approved session returns the `identityId` every Pix order uses.
3. **Deposit.** Quote reais to USDC, create the order, show the Pix charge (QR code and copy-and-paste code). The USDC arrives seconds after the Pix clears: a 4 s median over 90 days of production orders ([measured times](https://notus.team/guides/pix-to-usdc)).
4. **Withdrawal.** Quote USDC to reais, create the order, sign one operation, and the reais go to the user's Pix key. The network fee is paid in USDC, so the wallet never needs POL.
5. **Orders.** The wallet's `ON_RAMP` and `OFF_RAMP` history, refreshed every 5 seconds.

The reais leg is executed by regulated Brazilian partners (Pods for USDC, USDT and BRLA, Transfero for BRZ). Your app routes orders; it never receives reais.

## Run it

You need a Notus project API key with Pix ramps turned on. Ramps are enabled per project: [book a call](https://cal.com/hamilton-haskel-c9ggrd/30min) or write to dev@notus.team.

```sh
cp .env.example .env.local   # set NOTUS_API_KEY
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Where things are

| Path | What it does |
|---|---|
| `src/server/notus.ts` | The SDK client. The API key stays on the server. |
| `src/server/wallet.ts` | `getSmartWalletAddress` and `registerWallet` |
| `src/server/kyc.ts` | `createStandardIndividualVerification`, `processVerificationSession`, `getVerificationSessionResult` |
| `src/server/ramp.ts` | `createFiatQuote`, `createFiatDepositOrder`, `createFiatWithdrawalOrder`, `executeUserOperation`, `getWalletHistory` |
| `src/app/pix/` | One component per step |

## Before production

- **Signer.** The starter keeps a generated test key in `localStorage`. Replace it with the key from your login: [Privy](https://docs.notus.team/docs/guides/authentication/privy), [Web3Auth](https://docs.notus.team/docs/guides/authentication/web3auth), a passkey, or the user's own wallet. Only `privateKeyToAccount` and `signer.signMessage` change.
- **Auth.** The server actions trust the wallet address and identity id the browser sends. Tie them to your own user session.
- **Webhooks.** Polling the history is fine for a demo. In production, listen for the `ramp.deposit` and `ramp.withdraw` [webhooks](https://docs.notus.team/docs/guides/webhook-overview).
- **Errors worth handling:** `PIX_KEY_NOT_HOLDER` (the Pix key isn't in the user's name), `PIX_RECEIVER_BLOCKED` (the bank doesn't accept the provider's payouts), `FIAT_PROVIDER_KYC_NOT_APPROVED`, `FIAT_QUOTE_EXPIRED`. See [Deposit and withdraw with Pix](https://docs.notus.team/docs/guides/ramp-quickstart).

## Learn more

- [Pix API](https://notus.team/pix-api): endpoints, tokens and limits
- [How a Pix deposit becomes USDC](https://notus.team/guides/pix-to-usdc): each step, with settlement times
- [Brazil's stablecoin rules for apps](https://notus.team/guides/brazil-stablecoin-rules): BCB Resolutions 519, 520, 521 and 561
- [Notus docs](https://docs.notus.team) and [llms.txt](https://docs.notus.team/llms.txt) for coding agents

## License

MIT
