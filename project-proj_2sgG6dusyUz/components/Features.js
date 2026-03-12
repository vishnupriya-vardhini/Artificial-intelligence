function Features() {
  const features = [
    {
      icon: 'icon-wand',
      title: 'AI Content Generation',
      desc: 'Stuck on what to write? Our AI suggests impactful bullet points for your experience based on your role.',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: 'icon-layout-template',
      title: 'Professional Templates',
      desc: 'Choose from 20+ ATS-friendly designs trusted by recruiters at top tech companies.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: 'icon-circle-check',
      title: 'Real-time Scoring',
      desc: 'Get instant feedback on your resume strength and tips to improve readability and impact.',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: 'icon-file-text',
      title: 'PDF & Word Export',
      desc: 'Download your resume in high-quality PDF or editable Word format with a single click.',
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  return (
    <section id="features" className="py-24 bg-white" data-name="features" data-file="components/Features.js">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-bold text-[var(--primary)] uppercase tracking-wider mb-2">Why Choose Us</h2>
          <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Everything you need to land your dream internship</h3>
          <p className="text-lg text-gray-600">Build a resume that stands out from the pile. Our tools are designed specifically for students and fresh graduates.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-all hover:-translate-y-1 group">
              <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <div className={`${feature.icon} text-2xl`}></div>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}