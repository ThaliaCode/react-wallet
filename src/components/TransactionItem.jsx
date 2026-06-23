export function TransactionItem({ transaction }) {
  const isIncome = transaction.amount > 0;

  return (
    <article
      className={`rounded-lg border-l-4 bg-slate-50 p-5 ${
        isIncome ? "border-emerald-500" : "border-rose-500"
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900">
            {transaction.concept}
          </h3>

          <p className="text-xs uppercase text-slate-400">
            Nuevo movimiento
          </p>
        </div>

        <p
          className={`text-lg font-bold ${
            isIncome ? "text-emerald-500" : "text-rose-500"
          }`}
        >
          {isIncome ? "+" : "-"}${Math.abs(transaction.amount).toFixed(2)}
        </p>
      </div>
    </article>
  );
}