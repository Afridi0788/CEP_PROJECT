import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveCareerCards = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const careerStreams = [
    {
      id: 'engineering',
      title: 'Engineering & Technology',
      description: 'Build the future with cutting-edge technology and innovation',
      icon: 'Cpu',
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-600',
      careers: ['Software Engineer', 'Data Scientist', 'AI Specialist', 'Robotics Engineer'],
      averageSalary: '₹8-25 LPA',
      growthRate: '+15%',
      jobOpenings: '2.5M+',
      topCompanies: ['Google', 'Microsoft', 'Amazon', 'Apple'],
      skills: ['Programming', 'Problem Solving', 'Mathematics', 'Innovation'],
      category: 'technical'
    },
    {
      id: 'medical',
      title: 'Medical & Healthcare',
      description: 'Heal lives and make a meaningful impact on society',
      icon: 'Heart',
      color: 'red',
      gradient: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      textColor: 'text-red-600',
      careers: ['Doctor', 'Surgeon', 'Pharmacist', 'Medical Researcher'],
      averageSalary: '₹6-30 LPA',
      growthRate: '+12%',
      jobOpenings: '1.8M+',
      topCompanies: ['AIIMS', 'Apollo', 'Fortis', 'Max Healthcare'],
      skills: ['Biology', 'Chemistry', 'Empathy', 'Precision'],
      category: 'healthcare'
    },
    {
      id: 'business',
      title: 'Business & Management',
      description: 'Lead organizations and drive strategic growth',
      icon: 'TrendingUp',
      color: 'green',
      gradient: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-600',
      careers: ['Business Analyst', 'Marketing Manager', 'Consultant', 'Entrepreneur'],
      averageSalary: '₹5-20 LPA',
      growthRate: '+18%',
      jobOpenings: '3.2M+',
      topCompanies: ['McKinsey', 'Deloitte', 'KPMG', 'Accenture'],
      skills: ['Leadership', 'Communication', 'Strategy', 'Analytics'],
      category: 'business'
    },
    {
      id: 'arts',
      title: 'Arts & Creative',
      description: 'Express creativity and shape cultural narratives',
      icon: 'Palette',
      color: 'purple',
      gradient: 'from-purple-500 to-violet-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-600',
      careers: ['Graphic Designer', 'Content Creator', 'Filmmaker', 'Art Director'],
      averageSalary: '₹4-15 LPA',
      growthRate: '+22%',
      jobOpenings: '1.5M+',
      topCompanies: ['Adobe', 'Netflix', 'Disney', 'Ogilvy'],
      skills: ['Creativity', 'Visual Design', 'Storytelling', 'Innovation'],
      category: 'creative'
    },
    {
      id: 'science',
      title: 'Pure Sciences',
      description: 'Discover the mysteries of the universe through research',
      icon: 'Atom',
      color: 'orange',
      gradient: 'from-orange-500 to-amber-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      textColor: 'text-orange-600',
      careers: ['Research Scientist', 'Lab Technician', 'Environmental Scientist', 'Physicist'],
      averageSalary: '₹5-18 LPA',
      growthRate: '+10%',
      jobOpenings: '800K+',
      topCompanies: ['ISRO', 'DRDO', 'BARC', 'TIFR'],
      skills: ['Research', 'Analysis', 'Mathematics', 'Critical Thinking'],
      category: 'research'
    },
    {
      id: 'commerce',
      title: 'Commerce & Finance',
      description: 'Master the world of finance and business operations',
      icon: 'DollarSign',
      color: 'indigo',
      gradient: 'from-indigo-500 to-blue-500',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      textColor: 'text-indigo-600',
      careers: ['Chartered Accountant', 'Investment Banker', 'Financial Analyst', 'Tax Consultant'],
      averageSalary: '₹6-22 LPA',
      growthRate: '+14%',
      jobOpenings: '2.1M+',
      topCompanies: ['Goldman Sachs', 'JP Morgan', 'HDFC', 'ICICI'],
      skills: ['Mathematics', 'Analysis', 'Attention to Detail', 'Ethics'],
      category: 'finance'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Streams', icon: 'Grid3X3' },
    { id: 'technical', label: 'Technical', icon: 'Code' },
    { id: 'healthcare', label: 'Healthcare', icon: 'Heart' },
    { id: 'business', label: 'Business', icon: 'Briefcase' },
    { id: 'creative', label: 'Creative', icon: 'Palette' },
    { id: 'research', label: 'Research', icon: 'Microscope' },
    { id: 'finance', label: 'Finance', icon: 'DollarSign' }
  ];

  const filteredStreams = selectedFilter === 'all' 
    ? careerStreams 
    : careerStreams?.filter(stream => stream?.category === selectedFilter);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Compass" size={16} />
            <span>Career Exploration</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Discover Your Perfect{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              Career Path
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore diverse career streams with detailed insights, salary information, 
            and growth prospects to make informed decisions about your future.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters?.map((filter) => (
            <button
              key={filter?.id}
              onClick={() => setSelectedFilter(filter?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-smooth ${
                selectedFilter === filter?.id
                  ? 'bg-blue-600 text-white' :'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Icon name={filter?.icon} size={16} />
              <span>{filter?.label}</span>
            </button>
          ))}
        </div>

        {/* Career Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStreams?.map((stream, index) => (
            <motion.div
              key={stream?.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onHoverStart={() => setHoveredCard(stream?.id)}
              onHoverEnd={() => setHoveredCard(null)}
              className={`relative bg-white rounded-2xl border-2 ${stream?.borderColor} ${stream?.bgColor} p-6 transition-smooth hover-lift cursor-pointer group`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${stream?.gradient} text-white`}>
                  <Icon name={stream?.icon} size={24} />
                </div>
                <div className="text-right">
                  <div className={`text-sm font-bold ${stream?.textColor}`}>{stream?.averageSalary}</div>
                  <div className="text-xs text-gray-500">Avg. Salary</div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{stream?.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{stream?.description}</p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-2 bg-white rounded-lg">
                    <div className={`text-lg font-bold ${stream?.textColor}`}>{stream?.growthRate}</div>
                    <div className="text-xs text-gray-500">Growth Rate</div>
                  </div>
                  <div className="text-center p-2 bg-white rounded-lg">
                    <div className={`text-lg font-bold ${stream?.textColor}`}>{stream?.jobOpenings}</div>
                    <div className="text-xs text-gray-500">Job Openings</div>
                  </div>
                </div>

                {/* Popular Careers */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 mb-2">Popular Careers:</h4>
                  <div className="flex flex-wrap gap-1">
                    {stream?.careers?.slice(0, 3)?.map((career, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-white px-2 py-1 rounded-full text-gray-600 border"
                      >
                        {career}
                      </span>
                    ))}
                    {stream?.careers?.length > 3 && (
                      <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-600 border">
                        +{stream?.careers?.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Hover Content */}
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ 
                    opacity: hoveredCard === stream?.id ? 1 : 0,
                    height: hoveredCard === stream?.id ? 'auto' : 0
                  }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 border-t border-gray-200 space-y-3">
                    {/* Top Companies */}
                    <div>
                      <h5 className="text-xs font-semibold text-gray-700 mb-1">Top Companies:</h5>
                      <div className="flex flex-wrap gap-1">
                        {stream?.topCompanies?.map((company, idx) => (
                          <span key={idx} className="text-xs bg-white px-2 py-1 rounded text-gray-600">
                            {company}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Skills */}
                    <div>
                      <h5 className="text-xs font-semibold text-gray-700 mb-1">Key Skills:</h5>
                      <div className="flex flex-wrap gap-1">
                        {stream?.skills?.map((skill, idx) => (
                          <span key={idx} className={`text-xs px-2 py-1 rounded ${stream?.bgColor} ${stream?.textColor}`}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Action Button */}
                <Link to="/stream-selection-page" state={{ selectedStream: stream?.id }}>
                  <Button
                    variant="outline"
                    fullWidth
                    iconName="ArrowRight"
                    iconPosition="right"
                    className="group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600"
                  >
                    Explore Stream
                  </Button>
                </Link>
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{ 
                  scale: hoveredCard === stream?.id ? 1.1 : 1,
                  rotate: hoveredCard === stream?.id ? 5 : 0
                }}
                className={`absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r ${stream?.gradient} rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg`}
              >
                {index + 1}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Still Confused About Your Career Path?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Take our comprehensive career assessment to get personalized recommendations 
              based on your interests, skills, and personality traits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/stream-selection-page">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Brain"
                  iconPosition="left"
                  className="pulse-gentle"
                >
                  Take Career Assessment
                </Button>
              </Link>
              <Link to="/google-meet-counseling-page">
                <Button
                  variant="outline"
                  size="lg"
                  iconName="MessageCircle"
                  iconPosition="left"
                >
                  Talk to Expert
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InteractiveCareerCards;