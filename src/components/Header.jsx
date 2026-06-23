export function Header() {
  

  return (
    <>
      <header className="flex items-center justify-between border-b border-slate-200 px-8 py-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600 text-white">
          💳
        </div>

        <h1 className="text-2xl font-bold text-slate-900">
          React Wallet
        </h1>
      </div>

      <button className="text-2xl text-slate-500">
        ⚙️
      </button>
    </header>
    </>
  )
}