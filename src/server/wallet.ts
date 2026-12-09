"use server";

import { notus, run } from "./notus";

const FACTORY = "0x0000000000400CdFef5E2714E63d8040b700BC24";

export async function registerWallet(externallyOwnedAccount: string) {
  return run(async () => {
    const { wallet } = await notus.wallets.getSmartWalletAddress({ externallyOwnedAccount, factory: FACTORY });
    if (wallet.registeredAt) return wallet.walletAddress;

    const { wallet: registered } = await notus.wallets.registerWallet({ externallyOwnedAccount, factory: FACTORY });
    return registered.walletAddress;
  });
}
