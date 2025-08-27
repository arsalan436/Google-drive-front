export default function SidebarLayout({ children }) {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-60 bg-gray-100 border-r">
        <nav className="flex flex-col p-4 space-y-2">
          <button>My Drive</button>
          <button>Shared</button>
          <button>Starred</button>
          <button>Recent</button>
          <button>Trash</button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <header className="h-12 border-b flex items-center px-4 gap-2">
          <button className="btn">New</button>
          <button className="btn">Upload</button>
          <button className="btn">Share</button>
          <button className="btn">Sort</button>
          <button className="btn">Grid/List</button>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
