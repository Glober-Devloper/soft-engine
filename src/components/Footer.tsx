import React from 'react';
import { BookOpen, Mail, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Software Engineering</h3>
                <p className="text-sm text-slate-400">Complete Study Guide</p>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Master Software Engineering with comprehensive study materials, detailed explanations, 
              and extensive practice questions designed for academic excellence.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Study Resources</h4>
            <ul className="space-y-2 text-slate-400">
              <li>5 Complete Units</li>
              <li>200+ Practice Questions</li>
              <li>Detailed Explanations</li>
              <li>Interactive MCQ Tests</li>
              <li>Progress Tracking</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Units Covered</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Software Engineering Concepts</li>
              <li>Requirements Analysis</li>
              <li>Software Design</li>
              <li>Coding and Testing</li>
              <li>Software Maintenance</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center">
          <div className="flex items-center justify-center space-x-2 text-slate-400">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500" />
            <span>for students preparing for Software Engineering exams</span>
          </div>
          <p className="text-slate-500 text-sm mt-2">
            © 2025 Software Engineering Study Guide. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;