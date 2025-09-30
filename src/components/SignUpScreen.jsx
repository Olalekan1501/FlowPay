export default function SignUpScreen({ onBack, onComplete }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h2 className="text-xl font-bold mb-4">Sign Up</h2>
      <input
        type="email"
        placeholder="Email"
        className="border p-2 rounded mb-2"
      />
      <input
        type="password"
        placeholder="Password"
        className="border p-2 rounded mb-2"
      />
      <div className="flex gap-2 mt-4">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-gray-300 rounded"
        >
          Back
        </button>
        <button
          onClick={onComplete}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
