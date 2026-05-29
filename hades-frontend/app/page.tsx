export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex">

      {/* Sidebar */}
      <aside className="w-64 bg-zinc-950 border-r border-zinc-800 p-5">

        <h1 className="text-3xl font-bold text-yellow-400">
          Hades AI
        </h1>

        <p className="text-zinc-500 text-sm mt-1">
          Smart Money Intelligence
        </p>

        <nav className="mt-10 space-y-4">

          <div className="bg-yellow-500 text-black p-3 rounded-xl font-semibold">
            Dashboard
          </div>

          <div className="bg-zinc-900 p-3 rounded-xl hover:bg-zinc-800 cursor-pointer">
            AI Analyzer
          </div>

          <div className="bg-zinc-900 p-3 rounded-xl hover:bg-zinc-800 cursor-pointer">
            Bandarmology
          </div>

          <div className="bg-zinc-900 p-3 rounded-xl hover:bg-zinc-800 cursor-pointer">
            Hot Sector
          </div>

          <div className="bg-zinc-900 p-3 rounded-xl hover:bg-zinc-800 cursor-pointer">
            Whale Tracker
          </div>

        </nav>

      </aside>

      {/* Main */}
      <section className="flex-1 p-6">

        {/* Topbar */}
        <div className="flex items-center justify-between">

          <div>
            <h2 className="text-4xl font-bold">
              AI Market Dashboard
            </h2>

            <p className="text-zinc-500 mt-1">
              Real-time smart money monitoring
            </p>
          </div>

          <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl border border-green-500/30">
            Market Open
          </div>

        </div>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-4 mt-8">

          <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
            <h3 className="text-green-400 text-xl font-semibold">
              Bullish Signal
            </h3>

            <p className="text-5xl font-bold mt-4">
              12
            </p>

            <p className="text-green-400 mt-2">
              +24% from yesterday
            </p>
          </div>

          <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
            <h3 className="text-red-400 text-xl font-semibold">
              Bearish Signal
            </h3>

            <p className="text-5xl font-bold mt-4">
              5
            </p>

            <p className="text-red-400 mt-2">
              -8% from yesterday
            </p>
          </div>

          <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
            <h3 className="text-yellow-400 text-xl font-semibold">
              Pre-Markup
            </h3>

            <p className="text-5xl font-bold mt-4">
              8
            </p>

            <p className="text-yellow-400 mt-2">
              Smart accumulation detected
            </p>
          </div>

        </div>

        {/* Chart */}
        <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold">
              AI Confidence Chart
            </h3>

            <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-lg text-sm">
              Strong Bullish
            </div>
          </div>

          <div className="h-64 mt-6 rounded-xl bg-gradient-to-r from-green-500/10 to-yellow-500/10 flex items-center justify-center text-zinc-500">
            Chart Visualization Area
          </div>

        </div>

        {/* Table */}
        <div className="mt-8 bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden">

          <table className="w-full">

            <thead className="bg-zinc-800 text-zinc-300">
              <tr>
                <th className="text-left p-4">Ticker</th>
                <th className="text-left p-4">Signal</th>
                <th className="text-left p-4">AI Confidence</th>
                <th className="text-left p-4">Foreign Flow</th>
                <th className="text-left p-4">Volume</th>
              </tr>
            </thead>

            <tbody>

              <tr className="border-t border-zinc-800">
                <td className="p-4 font-bold">BREN</td>
                <td className="p-4 text-green-400">Bullish</td>
                <td className="p-4">92%</td>
                <td className="p-4 text-green-400">+125B</td>
                <td className="p-4">1.2B</td>
              </tr>

              <tr className="border-t border-zinc-800">
                <td className="p-4 font-bold">BBCA</td>
                <td className="p-4 text-red-400">Bearish</td>
                <td className="p-4">34%</td>
                <td className="p-4 text-red-400">-52B</td>
                <td className="p-4">850M</td>
              </tr>

              <tr className="border-t border-zinc-800">
                <td className="p-4 font-bold">TKIM</td>
                <td className="p-4 text-yellow-400">Pre-Markup</td>
                <td className="p-4">81%</td>
                <td className="p-4 text-green-400">+22B</td>
                <td className="p-4">430M</td>
              </tr>

            </tbody>

          </table>

        </div>

      </section>

    </main>
  );
}