// Converts a Mongoose Transaction document into the plain shape the
// frontend consumes (TransactionRow, TransactionDetail, etc). Centralizing
// this means every route - wallet, airtime, data, transactions - stays
// consistent without each controller re-inventing the mapping.
export function formatTransaction(tx) {
  return {
    id: tx._id.toString(),
    reference: tx.reference,
    type: tx.type,
    amount: tx.amount,
    fee: tx.fee ?? 0,
    status: tx.status,
    description: tx.description,
    provider: tx.provider,
    metadata: tx.metadata,
    date: tx.createdAt,
    createdAt: tx.createdAt,
  };
}
