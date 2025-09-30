export default function ReceivePaymentScreen({ onBack }) {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Receive Payment</h2>
      <p className="mb-4">Your QR code / payment link goes here</p>
      <button
        onClick={onBack}
        className="px-4 py-2 bg-gray-300 rounded"
      >
        Back
      </button>
    </div>
  );
}
