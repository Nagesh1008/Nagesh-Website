import { MapPin, DollarSign, Clock, ChevronRight } from 'lucide-react';

export default function Opportunities() {
  const opportunities = [
    {
      title: 'Customer Support Specialist',
      company: 'Global BPO Leader',
      location: 'Multiple Locations',
      type: 'Full-time',
      salary: 'Competitive + Benefits',
      highlights: ['International exposure', 'Career growth', 'Training provided']
    },
    {
      title: 'Technical Support Representative',
      company: 'Tech Solutions BPO',
      location: 'Remote/Hybrid',
      type: 'Full-time',
      salary: 'Above Market Rate',
      highlights: ['Work from home options', 'Latest technology', 'Performance bonuses']
    },
    {
      title: 'Sales Executive',
      company: 'Premier BPO Services',
      location: 'Major Cities',
      type: 'Full-time',
      salary: 'Base + Attractive Incentives',
      highlights: ['Uncapped earnings', 'International clients', 'Fast-track promotion']
    },
    {
      title: 'Team Leader',
      company: 'Leading Contact Center',
      location: 'Global Opportunities',
      type: 'Full-time',
      salary: 'Premium Package',
      highlights: ['Leadership role', 'Relocation assistance', 'Comprehensive benefits']
    }
  ];

  return (
    <section id="opportunities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Exciting Opportunities
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover current openings with premier international BPO companies. These are just a sample of the opportunities available.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {opportunities.map((opportunity, index) => (
            <div key={index} className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border-2 border-gray-200 hover:border-blue-500 hover:shadow-xl transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{opportunity.title}</h3>
                  <p className="text-blue-600 font-semibold">{opportunity.company}</p>
                </div>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  Open
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                  <span>{opportunity.location}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="w-5 h-5 mr-2 text-blue-600" />
                  <span>{opportunity.type}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <DollarSign className="w-5 h-5 mr-2 text-blue-600" />
                  <span>{opportunity.salary}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Key Highlights:</h4>
                <ul className="space-y-1">
                  {opportunity.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-center text-gray-600">
                      <ChevronRight className="w-4 h-4 mr-2 text-blue-600" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
              >
                Express Interest
              </a>
            </div>
          ))}
        </div>

        <div className="text-center bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-10 text-white">
          <h3 className="text-3xl font-bold mb-4">More Opportunities Available!</h3>
          <p className="text-xl mb-6 text-blue-50">
            These are just a few examples. I have access to hundreds of positions across various BPO sectors and locations.
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
          >
            Contact Me for Full List
          </a>
        </div>
      </div>
    </section>
  );
}
