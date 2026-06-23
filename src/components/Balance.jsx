export function Balance({ balance, income, expense }) {
  

  return (
    <>
       <section className="bg-slate-50 px-8 py-12 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-slate-500">
        Total Balance
      </p>

      <h2 className="mt-2 text-6xl font-extrabold text-slate-950">
        ${balance.toFixed(2)}
      </h2>

      <div className="mt-6 flex justify-center gap-10">
        <div>
          <p className="text-xs font-bold uppercase text-slate-400">
            Income
          </p>
          <p className="text-lg font-bold text-emerald-500">
            +${income.toFixed(2)}
          </p>
        </div>

        <div className="h-10 w-px bg-slate-300"></div>

        <div>
          <p className="text-xs font-bold uppercase text-slate-400">
            Expense
          </p>
          <p className="text-lg font-bold text-rose-500">
            -${Math.abs(expense).toFixed(2)}
          </p>
        </div>
      </div>
    </section>
    </>
  );
}