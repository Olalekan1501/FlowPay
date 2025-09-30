export default function WelcomeScreen({ onSignUp }) {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 to-purple-700 text-white">
      <h1 className="text-5xl font-extrabold mb-6">FlowPay 💸</h1>
      <p className="text-lg mb-10 text-center max-w-md">
        The easiest way to send and receive payments on Starknet.
      </p>
      <button
        onClick={onSignUp}
        className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl shadow-md hover:bg-gray-100 transition"
      >
        Get Started
      </button>
    </div>
  );
}
