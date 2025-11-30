import { Briefcase } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center mb-4">
              <Briefcase className="w-8 h-8 mr-2" />
              <span className="text-xl font-bold">Nagesh Panchal</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Your trusted partner for international BPO career opportunities. Connecting talent with excellence.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-white transition-colors">About</a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-white transition-colors">Services</a>
              </li>
              <li>
                <a href="#opportunities" className="text-gray-400 hover:text-white transition-colors">Opportunities</a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Specializations</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Customer Support Roles</li>
              <li>Technical Support Positions</li>
              <li>Sales & Business Development</li>
              <li>Team Leadership & Management</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} Nagesh Panchal - International BPO Recruitment Consultant. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
