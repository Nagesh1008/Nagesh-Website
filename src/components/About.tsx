import { Award, Users, Target } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Nagesh Panchal
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              With years of experience in international recruitment, I specialize in connecting exceptional talent with premier BPO organizations across the globe. My expertise spans multiple industries and roles, ensuring the perfect match between candidates and employers.
            </p>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              I understand that finding the right opportunity is more than just matching skills to job descriptions. It's about aligning career aspirations, cultural fit, and long-term growth potential. That's why I take a personalized approach to every placement.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              Whether you're looking to start your BPO career or take the next step in your professional journey, I'm here to guide you through every stage of the process with transparency, expertise, and dedication.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start">
                <div className="bg-blue-600 rounded-lg p-3 mr-4">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Industry Expertise</h3>
                  <p className="text-gray-700">Deep understanding of BPO sector requirements and trends across global markets</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start">
                <div className="bg-blue-600 rounded-lg p-3 mr-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Extensive Network</h3>
                  <p className="text-gray-700">Strong relationships with leading BPO companies worldwide ensuring premium opportunities</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start">
                <div className="bg-blue-600 rounded-lg p-3 mr-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Proven Results</h3>
                  <p className="text-gray-700">Track record of successful placements leading to long-term career satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
