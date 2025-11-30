import { Briefcase, Globe, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="absolute inset-0" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
      }}></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-full p-4 border border-white/20">
              <Briefcase className="w-12 h-12" />
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Nagesh Panchal
          </h1>

          <p className="text-2xl md:text-3xl font-light mb-4 text-blue-100">
            International BPO Recruitment Specialist
          </p>

          <p className="text-lg md:text-xl text-blue-50 max-w-3xl mx-auto mb-10 leading-relaxed">
            Connecting talented professionals with exciting global opportunities in the Business Process Outsourcing industry
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <a
              href="#opportunities"
              className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Explore Opportunities
            </a>
            <a
              href="#contact"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-700 transition-all duration-300 shadow-xl"
            >
              Get in Touch
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <Globe className="w-8 h-8 mb-3 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Global Network</h3>
              <p className="text-blue-100">Access to worldwide BPO opportunities</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <TrendingUp className="w-8 h-8 mb-3 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Career Growth</h3>
              <p className="text-blue-100">Positions that accelerate your career</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <Briefcase className="w-8 h-8 mb-3 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Expert Guidance</h3>
              <p className="text-blue-100">Personalized recruitment support</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
}
