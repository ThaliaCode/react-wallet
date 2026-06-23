import { TransactionItem } from "./TransactionItem";

export function History({ transactions }) {
  return (
    <section className="px-8 py-10">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">
          ↻ Historial
        </h2>

        <p className="text-xs text-slate-400">
          Últimos movimientos
        </p>
      </div>

      <div className="space-y-4">
        {transactions.map((transaction) => (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
          />
        ))}
      </div>
    </section>
  );
}