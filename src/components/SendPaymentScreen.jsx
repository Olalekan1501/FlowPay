export default function SendPaymentScreen({ onBack }) {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Send Payment</h2>
      <input
        type="text"
        placeholder="Recipient username"
        className="border p-2 rounded mb-2 w-full"
      />
      <input
        type="number"
        placeholder="Amount"
        className="border p-2 rounded mb-4 w-full"
      />
      <button
        onClick={onBack}
        className="px-4 py-2 bg-gray-300 rounded"
      >
        Back
      </button>
    </div>
  );
}
