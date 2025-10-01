import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import SuccessStoriesSection from './components/SuccessStoriesSection';
import InteractiveCareerCards from './components/InteractiveCareerCards';
import TrustIndicatorsSection from './components/TrustIndicatorsSection';
import AssessmentAccessSection from './components/AssessmentAccessSection';

const Homepage = () => {
  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>CareerCompass - Your Future Deserves the Right Guidance</title>
        <meta 
          name="description" 
          content="Discover your potential, design your path. CareerCompass offers personalized career assessments, expert counseling, and data-driven insights to help students make informed career decisions." 
        />
        <meta name="keywords" content="career guidance, career assessment, student counseling, career planning, stream selection, career compass" />
        <meta property="og:title" content="CareerCompass - Your Future Deserves the Right Guidance" />
        <meta property="og:description" content="Transform confusion into clarity with personalized career assessments and expert guidance." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/homepage" />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="pt-16">
          {/* Hero Section */}
          <HeroSection />

          {/* Success Stories Section */}
          <SuccessStoriesSection />

          {/* Interactive Career Cards */}
          <InteractiveCareerCards />

          {/* Assessment Access Section */}
          <AssessmentAccessSection />

          {/* Trust Indicators Section */}
          <TrustIndicatorsSection />
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Company Info */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 32 32"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="text-blue-400"
                    >
                      <circle
                        cx="16"
                        cy="16"
                        r="14"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M10 16L14 20L22 12"
                        stroke="#F59E0B"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="16"
                        cy="16"
                        r="3"
                        fill="#7C3AED"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-blue-400">CareerCompass</div>
                    <div className="text-xs text-gray-400">Guided Discovery</div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Empowering students to discover their potential and design their perfect career path 
                  through personalized assessments and expert guidance.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="font-semibold text-white mb-4">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="/homepage" className="text-gray-300 hover:text-blue-400 transition-colors">Home</a></li>
                  <li><a href="/stream-selection-page" className="text-gray-300 hover:text-blue-400 transition-colors">Career Assessment</a></li>
                  <li><a href="/student-dashboard" className="text-gray-300 hover:text-blue-400 transition-colors">Dashboard</a></li>
                  <li><a href="/google-meet-counseling-page" className="text-gray-300 hover:text-blue-400 transition-colors">Counseling</a></li>
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h3 className="font-semibold text-white mb-4">Resources</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Career Guides</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Success Stories</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Blog</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Help Center</a></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h3 className="font-semibold text-white mb-4">Contact</h3>
                <div className="space-y-2 text-sm text-gray-300">
                  <p>📧 support@careercompass.in</p>
                  <p>📞 +91 98765 43210</p>
                  <p>📍 New Delhi, India</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                © {new Date()?.getFullYear()} CareerCompass. All rights reserved.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Homepage;