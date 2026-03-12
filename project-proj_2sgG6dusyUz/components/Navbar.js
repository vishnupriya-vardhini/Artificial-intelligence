function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100" data-name="navbar" data-file="components/Navbar.js">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="w-8 h-8 rounded-lg bg-[var(--primary)] flex items-center justify-center text-white">
              <div className="icon-file-text text-xl"></div>
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">ResumeAI</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 hover:text-[var(--primary)] transition-colors font-medium">Features</a>
            <a href="#templates" className="text-gray-600 hover:text-[var(--primary)] transition-colors font-medium">Templates</a>
            <a href="#" className="text-gray-600 hover:text-[var(--primary)] transition-colors font-medium">Job Board</a>
            <button className="px-5 py-2 rounded-full bg-[var(--primary)] text-white font-medium hover:bg-[var(--primary-dark)] transition-all transform hover:scale-105 shadow-md hover:shadow-lg">
              Create Resume
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button className="text-gray-600 hover:text-gray-900 focus:outline-none">
              <div className="icon-menu text-2xl"></div>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}