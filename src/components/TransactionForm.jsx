import { useState } from "react";

export function TransactionForm({ addTransaction }) {
  const [concept, setConcept] = useState("");
  const [amount, setAmount] = useState("");
    function handleSubmit(event) {
    event.preventDefault();

    if (concept.trim() === "" || amount === "" || Number(amount) === 0) {
      alert("Por favor ingresa un concepto y un monto diferente de 0.");
      return;
  }

    const newTransaction = {
    id: Date.now(),
    concept: concept,
    amount: Number(amount),
  };

  addTransaction(newTransaction);

  setConcept("");
  setAmount("");
}

  

  return (
    <section className="px-8 py-10">
      <h2 className="mb-8 text-xl font-bold text-slate-900">
        ⊕ Nueva Transacción
      </h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Concepto
          </label>

          <input
            className="w-full rounded-lg border border-slate-300 px-4 py-4 outline-none"
            type="text"
            placeholder="Ej. Alquiler"
            value={concept}
            onChange={(event) => setConcept(event.target.value)}
          />
        </div>

        <div className="mt-6">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Monto
          </label>

          <input
            className="w-full rounded-lg border border-slate-300 px-4 py-4 outline-none"
            type="number"
            placeholder="$ 0.00"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />

          <p className="mt-3 text-xs italic text-slate-400">
            (Positivo = ingreso, negativo = gasto)
          </p>
        </div>

        <button
          className="mt-7 w-full rounded-lg bg-orange-600 py-4 font-bold text-white shadow-lg hover:bg-orange-700"
          type="submit"
        >
          + Agregar Transacción
        </button>
      </form>
    </section>
  );
}