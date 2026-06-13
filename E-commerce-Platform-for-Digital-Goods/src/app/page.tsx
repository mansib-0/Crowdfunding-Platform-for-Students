import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 p-6 flex justify-between items-center backdrop-blur-md sticky top-0 z-10 bg-slate-900/80">
        <h1 className="text-2xl font-extrabold tracking-tighter bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          DigitalDepot
        </h1>
        <nav className="space-x-6 text-sm font-medium">
          <a href="#" className="hover:text-blue-400 transition-colors">Templates</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Plugins</a>
          <a href="#" className="hover:text-blue-400 transition-colors">E-Books</a>
          <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-full transition-all">Cart (0)</button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-5xl font-bold mb-6 leading-tight">High-Quality Digital Assets for Creators</h2>
          <p className="text-lg text-slate-400 mb-8">
            Instantly download premium web templates, UI kits, and software plugins to supercharge your next project.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold px-8 py-3 rounded-full transition-all">
              Browse Catalog
            </button>
            <button className="border border-slate-700 hover:border-slate-500 px-8 py-3 rounded-full transition-all">
              Start Selling
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "SaaS Admin Dashboard UI Kit", price: "$49", category: "UI Kits" },
            { title: "Ultimate Next.js Boilerplate", price: "$129", category: "Templates" },
            { title: "Dark Mode Lightroom Presets", price: "$29", category: "Photography" }
          ].map((item, i) => (
            <div key={i} className="group rounded-2xl bg-slate-800 border border-slate-700 overflow-hidden hover:border-blue-500 transition-all hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1">
              <div className="aspect-video bg-slate-700 w-full relative">
                 <div className="absolute inset-0 flex items-center justify-center text-slate-500 font-medium">
                   [Preview Image Placeholder]
                 </div>
              </div>
              <div className="p-6">
                <p className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">{item.category}</p>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">{item.price}</span>
                  <button className="bg-slate-700 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
