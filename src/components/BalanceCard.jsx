export default function BalanceCard({ balance }) {
  return (
    <div className="bg-indigo-100 text-indigo-700 rounded-2xl p-5 border border-indigo-200">
      <p className="text-sm font-semibold">USD</p>
      <h2 className="text-3xl font-bold mt-1">{balance}</h2>
    </div>
  );
}

