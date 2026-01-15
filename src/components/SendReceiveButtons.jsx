export default function SendReceiveButtons() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <button className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition">
        Send
      </button>

      <button className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-medium transition">
        Receive
      </button>
    </div>
  );
}
