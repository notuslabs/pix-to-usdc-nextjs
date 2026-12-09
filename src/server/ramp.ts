"use server";

import { notus, run } from "./notus";

const POLYGON = 137;

export type QuoteDepositInput = { identityId: string; walletAddress: string; amountInBRL: string };

export async function quoteDeposit({ identityId, walletAddress, amountInBRL }: QuoteDepositInput) {
  return run(() =>
    notus.fiat.createFiatQuote({
      from: { currency: "BRL", amount: amountInBRL },
      to: { currency: "USDC" },
      chainId: POLYGON,
      identityId,
      walletAddress,
    }),
  );
}

export async function createDeposit(quoteId: string) {
  return run(() => notus.fiat.createFiatDepositOrder({ quoteId }));
}

export type QuoteWithdrawalInput = { identityId: string; walletAddress: string; amountInUSDC: string };

export async function quoteWithdrawal({ identityId, walletAddress, amountInUSDC }: QuoteWithdrawalInput) {
  return run(() =>
    notus.fiat.createFiatQuote({
      from: { currency: "USDC", amount: amountInUSDC },
      to: { currency: "BRL" },
      chainId: POLYGON,
      identityId,
      walletAddress,
    }),
  );
}

export type CreateWithdrawalInput = { quoteId: string; pixKey: string };

export async function createWithdrawal({ quoteId, pixKey }: CreateWithdrawalInput) {
  return run(() => notus.fiat.createFiatWithdrawalOrder({ quoteId, paymentMethod: { type: "PIX", pixKey } }));
}

export type ExecuteUserOperationInput = { userOperationHash: string; signature: string };

export async function executeUserOperation(input: ExecuteUserOperationInput) {
  return run(() => notus.userOperations.executeUserOperation(input));
}

export async function listRampOrders(walletAddress: string) {
  return run(async () => {
    const { transactions } = await notus.wallets.getWalletHistory({
      walletAddress,
      type: ["ON_RAMP", "OFF_RAMP"],
      take: 10,
    });
    return transactions;
  });
}
