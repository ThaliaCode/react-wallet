import { useState } from "react";
import { Header } from "./components/Header";
import { Balance } from "./components/Balance";
import { TransactionForm } from "./components/TransactionForm";
import { History } from "./components/History";

function App()  {
  const [transactions, setTransactions] = useState([]);

  const income = transactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((total, transaction) => total + transaction.amount, 0);

  const expense = transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((total, transaction) => total + transaction.amount, 0);

  const balance = income + expense;

  function addTransaction(newTransaction) {
    setTransactions([newTransaction, ...transactions]);
  }
  

  return (
    <>
   <main className="min-h-screen bg-slate-100 px-4 py-6">
      <section className="mx-auto max-w-md overflow-hidden rounded-xl bg-white shadow-lg md:max-w-5xl">
        <Header />

        <Balance
          balance={balance}
          income={income}
          expense={expense}
        />

        <section className="grid grid-cols-1 md:grid-cols-2">
          <TransactionForm addTransaction={addTransaction} />
          <History transactions={transactions} />
        </section>

        <footer className="bg-slate-100 py-5 text-center text-[10px] font-bold tracking-widest text-slate-400">
          REACT WALLET · 2024
        </footer>
      </section>
    </main>
   
    </>
  )
}

export default App
