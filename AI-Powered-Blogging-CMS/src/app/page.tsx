import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-neutral-200 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-neutral-100">
          <h1 className="text-xl font-bold text-neutral-900 tracking-tight">AI BlogCMS</h1>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <a href="#" className="flex items-center gap-3 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium">Dashboard</a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-neutral-600 hover:bg-neutral-50 rounded-lg font-medium transition-colors">Posts</a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-neutral-600 hover:bg-neutral-50 rounded-lg font-medium transition-colors">Analytics</a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-neutral-600 hover:bg-neutral-50 rounded-lg font-medium transition-colors">Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-8 shrink-0">
          <h2 className="text-lg font-semibold text-neutral-800">Content Generator</h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-neutral-500 font-medium">Credits: 1,420</span>
            <div className="h-8 w-8 bg-indigo-100 rounded-full border border-indigo-200"></div>
          </div>
        </header>

        {/* Dashboard Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto space-y-8">
            
            {/* AI Generator Box */}
            <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-8">
              <h3 className="text-xl font-bold mb-2">Create New Post</h3>
              <p className="text-neutral-500 mb-6 text-sm">Use AI to generate SEO-optimized articles in seconds.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Topic or Keyword</label>
                  <input type="text" placeholder="e.g. The Future of Next.js 14" className="w-full p-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow" />
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Tone</label>
                    <select className="w-full p-3 border border-neutral-300 rounded-lg outline-none bg-white">
                      <option>Professional</option>
                      <option>Casual</option>
                      <option>Humorous</option>
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Length</label>
                    <select className="w-full p-3 border border-neutral-300 rounded-lg outline-none bg-white">
                      <option>Short (~500 words)</option>
                      <option>Medium (~1000 words)</option>
                      <option>Long (~2000 words)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4">
                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-lg shadow-sm transition-colors w-full sm:w-auto flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    Generate Article
                  </button>
                </div>
              </div>
            </div>

            {/* Recent Drafts */}
            <div>
              <h3 className="text-lg font-bold mb-4">Recent Drafts</h3>
              <div className="space-y-3">
                {[
                  { title: "Mastering Tailwind CSS in 2024", status: "Review", date: "2 hrs ago" },
                  { title: "Why React Server Components Change Everything", status: "Draft", date: "Yesterday" }
                ].map((post, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl border border-neutral-200 flex justify-between items-center hover:border-indigo-300 cursor-pointer transition-colors">
                    <div>
                      <p className="font-semibold text-neutral-900">{post.title}</p>
                      <p className="text-xs text-neutral-500 mt-1">Edited {post.date}</p>
                    </div>
                    <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full">{post.status}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
