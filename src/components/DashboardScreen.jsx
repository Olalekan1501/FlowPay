export default function DashboardScreen({ onSend, onReceive }) {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>
      <p className="mb-6">Balance: $1,200 USDC</p>
      <div className="flex gap-4">
        <button
          onClick={onSend}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Send
        </button>
        <button
          onClick={onReceive}
          className="px-4 py-2 bg-purple-500 text-white rounded"
        >
          Receive
        </button>
      </div>
    </div>
  );
}
