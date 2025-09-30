export default function TransactionDetailScreen({ transaction, onBack }) {
  if (!transaction) return null;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Transaction Details</h2>
      <p>User: {transaction.username}</p>
      <p>Amount: {transaction.amount}</p>
      <p>Status: {transaction.status}</p>
      <p>Timestamp: {transaction.timestamp}</p>
      <button
        onClick={onBack}
        className="mt-4 px-4 py-2 bg-gray-300 rounded"
      >
        Back
      </button>
    </div>
  );
}
