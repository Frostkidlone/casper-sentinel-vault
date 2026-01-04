export default function Dashboard() {
  return (
    <div className="grid grid-cols-3 gap-6">
      <Metric title="Total Vault Value" value="— CSPR" />
      <Metric title="Your Stake" value="— CSPR" />
      <Metric title="Guardian Mode" value="Enabled" />

      <div className="col-span-3 bg-[#0F172A] p-6 rounded-xl">
        <h2 className="text-lg mb-2">Vault Status</h2>
        <p className="text-slate-400">
          Funds are protected with cooldown design and guardian approval.
        </p>
      </div>
    </div>
  )
}

function Metric({ title, value }: any) {
  return (
    <div className="bg-[#0F172A] p-5 rounded-xl">
      <p className="text-slate-400 text-sm">{title}</p>
      <p className="text-2xl mt-2">{value}</p>
    </div>
  )
}
