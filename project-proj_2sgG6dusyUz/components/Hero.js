function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden" data-name="hero" data-file="components/Hero.js">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-b from-blue-50 to-white"></div>
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 left-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-8 z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-semibold">
              <div className="icon-sparkles text-sm"></div>
              <span>AI-Powered Resume Builder V2.0</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
              Craft Your Career <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-purple-600">
                With Intelligence
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
              Stop struggling with formatting. Our AI analyzes your skills and education to build a professional, ATS-friendly resume that lands interviews.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 rounded-xl bg-[var(--primary)] text-white font-bold text-lg hover:bg-[var(--primary-dark)] transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2">
                Build My Resume
                <div className="icon-arrow-right"></div>
              </button>
              <button className="px-8 py-4 rounded-xl bg-white text-gray-700 border border-gray-200 font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                <div className="icon-circle-play text-[var(--primary)]"></div>
                Watch Demo
              </button>
            </div>
            
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                     <img src={`https://randomuser.me/api/portraits/thumb/men/${i+20}.jpg`} alt="User" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium text-gray-500">
                Trusted by <span className="text-gray-900 font-bold">10,000+</span> students
              </p>
            </div>
          </div>

          {/* 3D Motion Object / Image */}
          <div className="relative perspective-1000 h-[500px] flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-md animate-float preserve-3d">
              {/* Main Card */}
              <div className="relative z-20 bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 transform rotate-y-12 transition-transform duration-500 hover:rotate-y-6">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                <div className="p-1">
                   <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Student using laptop" 
                    className="w-full h-64 object-cover rounded-2xl"
                   />
                </div>
                <div className="p-6 bg-white">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                            <div className="icon-user text-xl"></div>
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">Alex Johnson</h3>
                            <p className="text-xs text-gray-500">Computer Science Student</p>
                        </div>
                        <div className="ml-auto">
                            <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">98% Match</span>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="h-2 bg-gray-100 rounded-full w-3/4"></div>
                        <div className="h-2 bg-gray-100 rounded-full w-full"></div>
                        <div className="h-2 bg-gray-100 rounded-full w-5/6"></div>
                    </div>
                    <div className="mt-6 flex gap-3">
                         <div className="flex-1 py-2 bg-gray-50 rounded-lg text-center text-xs font-medium text-gray-600">Skills</div>
                         <div className="flex-1 py-2 bg-gray-50 rounded-lg text-center text-xs font-medium text-gray-600">Experience</div>
                         <div className="flex-1 py-2 bg-[var(--primary)] rounded-lg text-center text-xs font-medium text-white shadow-lg shadow-blue-200">Generated</div>
                    </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -right-8 top-10 z-30 p-4 bg-white rounded-xl shadow-xl border border-gray-100 animate-bounce" style={{animationDuration: '3s'}}>
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg text-green-600">
                        <div className="icon-check text-lg"></div>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-medium">Resume Score</p>
                        <p className="text-lg font-bold text-gray-900">98/100</p>
                    </div>
                 </div>
              </div>

              <div className="absolute -left-8 bottom-20 z-30 p-4 bg-white rounded-xl shadow-xl border border-gray-100 animate-bounce" style={{animationDuration: '4s', animationDelay: '1s'}}>
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                        <div className="icon-briefcase text-lg"></div>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-medium">Job Match</p>
                        <p className="text-sm font-bold text-gray-900">High Potential</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}