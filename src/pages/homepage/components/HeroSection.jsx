import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [currentPathIndex, setCurrentPathIndex] = useState(0);
  
  const careerPaths = [
    { name: "Engineering", color: "text-blue-600", icon: "Cpu" },
    { name: "Medicine", color: "text-red-600", icon: "Heart" },
    { name: "Business", color: "text-green-600", icon: "TrendingUp" },
    { name: "Arts", color: "text-purple-600", icon: "Palette" },
    { name: "Science", color: "text-orange-600", icon: "Atom" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPathIndex((prev) => (prev + 1) % careerPaths?.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>
      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
              >
                <Icon name="Sparkles" size={16} />
                <span>Trusted by 50,000+ Students</span>
              </motion.div>

              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Your Future Deserves the{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Right Guidance
                </span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Discover your potential, design your path. Where confusion becomes clarity through 
                personalized assessments, expert counseling, and data-driven career insights.
              </p>

              {/* Dynamic Career Path Display */}
              <div className="flex items-center space-x-3 py-4">
                <span className="text-gray-500 font-medium">Explore careers in:</span>
                <motion.div
                  key={currentPathIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex items-center space-x-2 ${careerPaths?.[currentPathIndex]?.color} font-semibold`}
                >
                  <Icon name={careerPaths?.[currentPathIndex]?.icon} size={20} />
                  <span>{careerPaths?.[currentPathIndex]?.name}</span>
                </motion.div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/stream-selection-page">
                <Button 
                  variant="default" 
                  size="lg"
                  iconName="Compass"
                  iconPosition="left"
                  className="pulse-gentle w-full sm:w-auto"
                >
                  Start Your Discovery Journey
                </Button>
              </Link>
              
              <Link to="/google-meet-counseling-page">
                <Button 
                  variant="outline" 
                  size="lg"
                  iconName="Video"
                  iconPosition="left"
                  className="w-full sm:w-auto"
                >
                  Book Free Counseling
                </Button>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">98%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">15K+</div>
                <div className="text-sm text-gray-600">Career Paths</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">24/7</div>
                <div className="text-sm text-gray-600">Support</div>
              </div>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Career Pathway Visualization */}
            <div className="relative w-full h-96 lg:h-[500px]">
              <svg className="w-full h-full" viewBox="0 0 400 400">
                {/* Central Hub */}
                <motion.circle
                  cx="200"
                  cy="200"
                  r="40"
                  fill="var(--color-primary)"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                />
                <text x="200" y="205" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
                  YOU
                </text>

                {/* Career Path Nodes */}
                {careerPaths?.map((path, index) => {
                  const angle = (index * 72) - 90; // 360/5 = 72 degrees apart
                  const radian = (angle * Math.PI) / 180;
                  const x = 200 + 120 * Math.cos(radian);
                  const y = 200 + 120 * Math.sin(radian);

                  return (
                    <g key={path?.name}>
                      {/* Connection Line */}
                      <motion.line
                        x1="200"
                        y1="200"
                        x2={x}
                        y2={y}
                        stroke="var(--color-border)"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                      />
                      {/* Career Node */}
                      <motion.circle
                        cx={x}
                        cy={y}
                        r="25"
                        fill="white"
                        stroke="var(--color-primary)"
                        strokeWidth="2"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                        className="cursor-pointer hover:fill-blue-50 transition-colors"
                      />
                      {/* Career Icon */}
                      <foreignObject x={x-12} y={y-12} width="24" height="24">
                        <Icon name={path?.icon} size={24} color="var(--color-primary)" />
                      </foreignObject>
                      {/* Career Label */}
                      <text 
                        x={x} 
                        y={y + 45} 
                        textAnchor="middle" 
                        fontSize="12" 
                        fontWeight="600"
                        fill="var(--color-text-primary)"
                      >
                        {path?.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-8 right-8 bg-white rounded-lg shadow-lg p-3"
              >
                <div className="flex items-center space-x-2">
                  <Icon name="TrendingUp" size={16} color="green" />
                  <span className="text-sm font-medium">95% Job Placement</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-8 left-8 bg-white rounded-lg shadow-lg p-3"
              >
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={16} color="blue" />
                  <span className="text-sm font-medium">Expert Mentors</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center space-y-2 text-gray-400">
          <span className="text-sm">Discover More</span>
          <Icon name="ChevronDown" size={20} />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;