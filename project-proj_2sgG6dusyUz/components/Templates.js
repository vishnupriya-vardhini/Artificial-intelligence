function Templates() {
  return (
    <section id="templates" className="py-24 bg-[var(--bg-light)] overflow-hidden" data-name="templates" data-file="components/Templates.js">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
           <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Stunning Templates</h2>
           <p className="text-lg text-gray-600 max-w-xl">From creative to corporate, find a style that matches your industry and personality.</p>
        </div>
        <button className="text-[var(--primary)] font-bold flex items-center gap-2 hover:gap-3 transition-all">
          View All Templates <div className="icon-arrow-right"></div>
        </button>
      </div>

      <div className="relative">
        <div className="flex gap-8 overflow-x-auto pb-12 px-4 sm:px-6 lg:px-8 snap-x">
           {[1, 2, 3].map((item, index) => (
             <div key={index} className="min-w-[300px] md:min-w-[350px] snap-center">
               <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 group cursor-pointer">
                 <div className="h-[450px] bg-gray-100 relative overflow-hidden">
                    {/* Mock Resume Content */}
                    <div className={`w-full h-full p-6 ${index === 0 ? 'bg-white' : index === 1 ? 'bg-slate-50' : 'bg-stone-50'}`}>
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-16 h-16 rounded-full bg-gray-300"></div>
                            <div className="text-right">
                                <div className="h-4 bg-gray-800 rounded w-32 mb-2 ml-auto"></div>
                                <div className="h-3 bg-[var(--primary)] rounded w-24 ml-auto"></div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="h-2 bg-gray-200 rounded w-full"></div>
                            <div className="h-2 bg-gray-200 rounded w-5/6"></div>
                            <div className="h-2 bg-gray-200 rounded w-full"></div>
                        </div>
                        <div className="mt-8 grid grid-cols-3 gap-4">
                             <div className="col-span-1 space-y-2">
                                <div className="h-3 bg-gray-300 rounded w-1/2 mb-4"></div>
                                <div className="h-2 bg-gray-200 rounded w-full"></div>
                                <div className="h-2 bg-gray-200 rounded w-full"></div>
                             </div>
                             <div className="col-span-2 space-y-2">
                                <div className="h-3 bg-gray-300 rounded w-1/3 mb-4"></div>
                                <div className="h-2 bg-gray-200 rounded w-full"></div>
                                <div className="h-2 bg-gray-200 rounded w-5/6"></div>
                                <div className="h-2 bg-gray-200 rounded w-full"></div>
                             </div>
                        </div>
                    </div>
                    
                    {/* Overlay on Hover */}
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                        <button className="bg-white text-black px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform">Use This Template</button>
                    </div>
                 </div>
                 <div className="p-4 border-t border-gray-100">
                    <h3 className="font-bold text-lg text-gray-900">{index === 0 ? 'Modern Minimal' : index === 1 ? 'Tech Specialist' : 'Creative Director'}</h3>
                    <p className="text-sm text-gray-500">Best for: {index === 0 ? 'General' : index === 1 ? 'Engineering' : 'Design'}</p>
                 </div>
               </div>
             </div>
           ))}
        </div>
      </div>
      
      {/* Testimonial Banner */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-[var(--primary)] rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
                <div className="icon-quote text-4xl text-blue-300 mx-auto mb-4"></div>
                <p className="text-xl md:text-2xl font-medium mb-6">"I got calls from Google and Amazon within a week of using ResumeAI. The templates are so clean and professional!"</p>
                <div className="flex items-center justify-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20">
                         <img src="https://randomuser.me/api/portraits/thumb/women/44.jpg" className="w-full h-full rounded-full" alt="Sarah" />
                    </div>
                    <div className="text-left">
                        <p className="font-bold text-sm">Sarah Jenkins</p>
                        <p className="text-xs text-blue-200">Software Engineering Student</p>
                    </div>
                </div>
            </div>
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>
      </div>
    </section>
  );
}