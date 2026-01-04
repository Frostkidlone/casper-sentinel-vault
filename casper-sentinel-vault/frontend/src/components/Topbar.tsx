export default function Topbar() {
  return (
    <div className="h-16 flex justify-between items-center px-6 border-b border-white/10">
      <span className="text-slate-400">Casper Testnet</span>
      <button className="bg-indigo-500 px-4 py-2 rounded-lg">
        Connect Wallet
      </button>
    </div>
  )
}
