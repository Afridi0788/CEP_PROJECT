import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AssessmentAccessSection = () => {
  const [selectedAssessment, setSelectedAssessment] = useState('interest');

  const assessmentTypes = [
    {
      id: 'interest',
      title: 'Interest Assessment',
      description: 'Discover what truly motivates and excites you',
      icon: 'Heart',
      color: 'red',
      gradient: 'from-red-500 to-pink-500',
      duration: '15 minutes',
      questions: '45 questions',
      features: [
        'Holland Code Analysis',
        'Career Interest Mapping',
        'Personality Type Insights',
        'Stream Recommendations'
      ],
      sampleQuestions: [
        'Do you enjoy working with numbers and data?',
        'Are you drawn to creative and artistic activities?',
        'Do you prefer helping and teaching others?'
      ],
      route: '/stream-selection-page'
    },
    {
      id: 'aptitude',
      title: 'Aptitude Test',
      description: 'Measure your natural abilities and cognitive strengths',
      icon: 'Brain',
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500',
      duration: '45 minutes',
      questions: '60 questions',
      features: [
        'Logical Reasoning',
        'Numerical Ability',
        'Verbal Comprehension',
        'Spatial Intelligence'
      ],
      sampleQuestions: [
        'If A = 1, B = 2, C = 3, what is the value of CAB?',
        'Complete the pattern: 2, 6, 18, 54, ?',
        'Choose the word that best completes the analogy'
      ],
      route: '/student-dashboard'
    },
    {
      id: 'personality',
      title: 'Personality Profile',
      description: 'Understand your behavioral patterns and work style',
      icon: 'User',
      color: 'purple',
      gradient: 'from-purple-500 to-violet-500',
      duration: '20 minutes',
      questions: '50 questions',
      features: [
        'Big Five Personality Traits',
        'Work Style Preferences',
        'Communication Patterns',
        'Leadership Potential'
      ],
      sampleQuestions: [
        'I enjoy being the center of attention in groups',
        'I prefer to plan things well in advance',
        'I am comfortable taking risks in new situations'
      ],
      route: '/student-dashboard'
    },
    {
      id: 'skills',
      title: 'Skills Assessment',
      description: 'Evaluate your current abilities and identify growth areas',
      icon: 'Target',
      color: 'green',
      gradient: 'from-green-500 to-emerald-500',
      duration: '30 minutes',
      questions: '40 questions',
      features: [
        'Technical Skills Evaluation',
        'Soft Skills Analysis',
        'Learning Agility Test',
        'Skill Gap Identification'
      ],
      sampleQuestions: [
        'Rate your proficiency in problem-solving',
        'How comfortable are you with public speaking?',
        'Assess your ability to work under pressure'
      ],
      route: '/student-dashboard'
    }
  ];

  const quickStats = [
    { value: '2.5M+', label: 'Assessments Completed', icon: 'CheckCircle' },
    { value: '98.7%', label: 'Accuracy Rate', icon: 'Target' },
    { value: '15 min', label: 'Average Duration', icon: 'Clock' },
    { value: '24/7', label: 'Available Anytime', icon: 'Calendar' }
  ];

  const currentAssessment = assessmentTypes?.find(a => a?.id === selectedAssessment);

  return (
    <section className="py-20 bg-gradient-to-br from-white to-gray-50">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Zap" size={16} />
            <span>Instant Assessment Access</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Start Your Journey with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
              Free Assessments
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take scientifically-designed assessments to discover your interests, abilities, 
            and personality traits. Get instant results and personalized career recommendations.
          </p>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {quickStats?.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-4 bg-white rounded-xl shadow-elevated"
            >
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 text-blue-600 mb-3">
                <Icon name={stat?.icon} size={20} />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat?.value}</div>
              <div className="text-sm text-gray-600">{stat?.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Assessment Selection */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Assessment</h3>
            
            <div className="space-y-4">
              {assessmentTypes?.map((assessment) => (
                <motion.div
                  key={assessment?.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedAssessment(assessment?.id)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-smooth ${
                    selectedAssessment === assessment?.id
                      ? `border-${assessment?.color}-500 bg-${assessment?.color}-50`
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${assessment?.gradient} text-white flex-shrink-0`}>
                      <Icon name={assessment?.icon} size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">
                        {assessment?.title}
                      </h4>
                      <p className="text-gray-600 text-sm mb-3">
                        {assessment?.description}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Icon name="Clock" size={14} />
                          <span>{assessment?.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="HelpCircle" size={14} />
                          <span>{assessment?.questions}</span>
                        </div>
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedAssessment === assessment?.id
                        ? `border-${assessment?.color}-500 bg-${assessment?.color}-500`
                        : 'border-gray-300'
                    }`}>
                      {selectedAssessment === assessment?.id && (
                        <Icon name="Check" size={12} color="white" />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Assessment Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-floating p-8"
          >
            <div className="text-center mb-6">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${currentAssessment?.gradient} text-white mb-4`}>
                <Icon name={currentAssessment?.icon} size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {currentAssessment?.title}
              </h3>
              <p className="text-gray-600">{currentAssessment?.description}</p>
            </div>

            {/* Assessment Details */}
            <div className="space-y-6">
              {/* Features */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">What You'll Discover:</h4>
                <div className="space-y-2">
                  {currentAssessment?.features?.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Icon name="CheckCircle" size={16} className="text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample Questions */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Sample Questions:</h4>
                <div className="space-y-3">
                  {currentAssessment?.sampleQuestions?.map((question, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-start space-x-3">
                        <div className={`w-6 h-6 rounded-full bg-${currentAssessment?.color}-100 text-${currentAssessment?.color}-600 flex items-center justify-center text-sm font-bold flex-shrink-0`}>
                          {index + 1}
                        </div>
                        <p className="text-gray-700 text-sm">{question}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Assessment Info */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{currentAssessment?.duration}</div>
                    <div className="text-sm text-gray-600">Duration</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{currentAssessment?.questions}</div>
                    <div className="text-sm text-gray-600">Questions</div>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <Link to={currentAssessment?.route}>
                  <Button
                    variant="default"
                    fullWidth
                    size="lg"
                    iconName="Play"
                    iconPosition="left"
                    className="pulse-gentle"
                  >
                    Start {currentAssessment?.title}
                  </Button>
                </Link>
                
                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-2">
                    ✨ Completely Free • No Registration Required • Instant Results
                  </p>
                  <Link to="/google-meet-counseling-page">
                    <Button
                      variant="ghost"
                      iconName="MessageCircle"
                      iconPosition="left"
                    >
                      Need Help? Talk to Expert
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Discover Your Perfect Career Path?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join thousands of students who have found clarity and direction through our 
              comprehensive career assessments. Start your journey today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/stream-selection-page">
                <Button
                  variant="secondary"
                  size="lg"
                  iconName="Rocket"
                  iconPosition="left"
                  className="bg-white text-blue-600 hover:bg-gray-100"
                >
                  Take All Assessments
                </Button>
              </Link>
              <Link to="/student-dashboard">
                <Button
                  variant="outline"
                  size="lg"
                  iconName="BarChart3"
                  iconPosition="left"
                  className="border-white text-white hover:bg-white hover:text-blue-600"
                >
                  View Sample Results
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AssessmentAccessSection;