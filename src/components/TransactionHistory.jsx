export default function TransactionHistory({ transactions = [] }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-slate-900">Transaction History</h3>
        <span className="text-sm text-slate-500">
          {transactions.length} items
        </span>
      </div>

      <div className="space-y-3">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition"
          >
            <div>
              <p className="font-medium text-slate-900">{tx.title}</p>
              <p className="text-sm text-slate-500">{tx.date}</p>
            </div>

            <p
              className={`font-semibold ${
                tx.type === "in"
                  ? "text-emerald-600"
                  : "text-rose-500"
              }`}
            >
              {tx.type === "in" ? "+" : "-"}${tx.amount}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

