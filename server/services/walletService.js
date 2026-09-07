import User from "../models/User.js";

/**
 * Thrown when a debit is attempted against a wallet that doesn't have
 * enough funds. Controllers can catch this specifically to return a
 * clean 402/400 response instead of a generic 500.
 */
export class InsufficientBalanceError extends Error {
  constructor(message = "Insufficient wallet balance") {
    super(message);
    this.name = "InsufficientBalanceError";
  }
}

/**
 * Atomically increments a user's wallet balance.
 *
 * Using MongoDB's $inc means the increment happens inside a single atomic
 * document operation on the database side - there's no "read balance,
 * add amount, write balance" round trip in application code, so two
 * concurrent credits can never clobber each other.
 */
export async function creditWallet(userId, amount) {
  if (!(amount > 0)) {
    throw new Error("Credit amount must be greater than zero");
  }

  const user = await User.findByIdAndUpdate(
    userId,
    { $inc: { walletBalance: amount } },
    { new: true }
  );

  if (!user) {
    throw new Error("User not found");
  }

  return user;
}

/**
 * Atomically debits a user's wallet, but only if the balance check and the
 * decrement happen together as one query. The filter requires
 * walletBalance >= amount, so if two requests race to spend the same
 * naira, at most one of them can match and succeed - the other gets
 * `null` back and we surface it as InsufficientBalanceError. This is what
 * prevents double-spending without needing a multi-document transaction.
 */
export async function debitWallet(userId, amount) {
  if (!(amount > 0)) {
    throw new Error("Debit amount must be greater than zero");
  }

  const user = await User.findOneAndUpdate(
    { _id: userId, walletBalance: { $gte: amount } },
    { $inc: { walletBalance: -amount } },
    { new: true }
  );

  if (!user) {
    throw new InsufficientBalanceError();
  }

  return user;
}
