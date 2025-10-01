import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustIndicatorsSection = () => {
  const certifications = [
    {
      name: "ISO 9001:2015 Certified",
      description: "Quality Management System",
      icon: "Award",
      color: "blue"
    },
    {
      name: "NCERT Approved",
      description: "Educational Content Partner",
      icon: "BookOpen",
      color: "green"
    },
    {
      name: "CBSE Recognized",
      description: "Career Guidance Partner",
      icon: "GraduationCap",
      color: "purple"
    },
    {
      name: "Microsoft Partner",
      description: "Technology Integration",
      icon: "Monitor",
      color: "orange"
    }
  ];

  const partnerInstitutions = [
    {
      name: "Delhi Public School",
      logo: "https://images.unsplash.com/photo-1562774053-701939374585?w=120&h=80&fit=crop",
      type: "School Partner"
    },
    {
      name: "Kendriya Vidyalaya",
      logo: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=120&h=80&fit=crop",
      type: "Government School"
    },
    {
      name: "Ryan International",
      logo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=120&h=80&fit=crop",
      type: "Private School"
    },
    {
      name: "DAV Public School",
      logo: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=120&h=80&fit=crop",
      type: "Educational Partner"
    },
    {
      name: "Amity International",
      logo: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=120&h=80&fit=crop",
      type: "Premium Partner"
    },
    {
      name: "St. Xavier\'s School",
      logo: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=120&h=80&fit=crop",
      type: "Legacy Partner"
    }
  ];

  const performanceMetrics = [
    {
      value: "98.5%",
      label: "Student Satisfaction Rate",
      description: "Based on 50,000+ student feedback",
      icon: "ThumbsUp",
      color: "green"
    },
    {
      value: "94.2%",
      label: "Career Goal Achievement",
      description: "Students reaching their target careers",
      icon: "Target",
      color: "blue"
    },
    {
      value: "89.7%",
      label: "College Admission Success",
      description: "Students getting into preferred colleges",
      icon: "GraduationCap",
      color: "purple"
    },
    {
      value: "96.1%",
      label: "Parent Recommendation Rate",
      description: "Parents recommending CareerCompass",
      icon: "Users",
      color: "orange"
    }
  ];

  const expertEndorsements = [
    {
      name: "Dr. Rajesh Kumar",
      title: "Former Director, IIT Delhi",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      quote: "CareerCompass has revolutionized career guidance with its data-driven approach and personalized assessments.",
      credentials: "PhD in Computer Science, 25+ years in education"
    },
    {
      name: "Prof. Meera Sharma",
      title: "Career Counseling Expert",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      quote: "The platform's comprehensive assessment methodology is scientifically sound and remarkably effective.",
      credentials: "M.Phil Psychology, Certified Career Counselor"
    },
    {
      name: "Dr. Amit Patel",
      title: "Education Policy Advisor",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      quote: "I've seen significant improvement in student career clarity after using CareerCompass assessments.",
      credentials: "PhD Education, Former CBSE Board Member"
    }
  ];

  const industryRecognitions = [
    {
      award: "Best EdTech Innovation 2024",
      organization: "Education Excellence Awards",
      year: "2024"
    },
    {
      award: "Top Career Guidance Platform",
      organization: "Digital India Awards",
      year: "2023"
    },
    {
      award: "Student Choice Award",
      organization: "National Education Summit",
      year: "2023"
    },
    {
      award: "Innovation in Assessment",
      organization: "EdTech India Conference",
      year: "2024"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Shield" size={16} />
            <span>Trusted & Verified</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Trusted by{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">
              50,000+ Students
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our commitment to excellence is validated by certifications, partnerships, 
            and measurable outcomes that speak for themselves.
          </p>
        </motion.div>

        {/* Performance Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {performanceMetrics?.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-elevated text-center hover-lift"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-${metric?.color}-100 text-${metric?.color}-600 mb-4`}>
                <Icon name={metric?.icon} size={24} />
              </div>
              <div className={`text-3xl font-bold text-${metric?.color}-600 mb-2`}>
                {metric?.value}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{metric?.label}</h3>
              <p className="text-sm text-gray-600">{metric?.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Certifications & Recognition */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-floating mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Certifications & Recognition</h3>
            <p className="text-gray-600">Validated by leading educational and industry bodies</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {certifications?.map((cert, index) => (
              <div key={index} className="text-center p-4 border border-gray-200 rounded-xl hover:shadow-md transition-smooth">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-${cert?.color}-100 text-${cert?.color}-600 mb-3`}>
                  <Icon name={cert?.icon} size={24} />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">{cert?.name}</h4>
                <p className="text-sm text-gray-600">{cert?.description}</p>
              </div>
            ))}
          </div>

          {/* Industry Awards */}
          <div className="border-t border-gray-200 pt-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4 text-center">Recent Awards & Recognition</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {industryRecognitions?.map((recognition, index) => (
                <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm font-semibold text-gray-900">{recognition?.award}</div>
                  <div className="text-xs text-gray-600 mt-1">{recognition?.organization}</div>
                  <div className="text-xs text-blue-600 font-medium">{recognition?.year}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Partner Institutions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Partner Institutions</h3>
            <p className="text-gray-600">Collaborating with India's leading educational institutions</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-elevated">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {partnerInstitutions?.map((partner, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div className="relative mb-3 overflow-hidden rounded-lg">
                    <Image
                      src={partner?.logo}
                      alt={partner?.name}
                      className="w-full h-16 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">{partner?.name}</h4>
                  <p className="text-xs text-gray-600">{partner?.type}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Expert Endorsements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Expert Endorsements</h3>
            <p className="text-gray-600">Recommended by leading educators and industry professionals</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {expertEndorsements?.map((expert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white rounded-2xl p-6 shadow-elevated hover-lift"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <Image
                    src={expert?.image}
                    alt={expert?.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{expert?.name}</h4>
                    <p className="text-sm text-blue-600 font-medium">{expert?.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{expert?.credentials}</p>
                  </div>
                </div>
                
                <blockquote className="text-gray-700 italic">
                  <Icon name="Quote" size={20} className="text-blue-200 mb-2" />
                  "{expert?.quote}"
                </blockquote>

                <div className="flex items-center mt-4 pt-4 border-t border-gray-200">
                  <div className="flex text-yellow-400">
                    {[...Array(5)]?.map((_, i) => (
                      <Icon key={i} name="Star" size={16} className="fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">Verified Expert</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustIndicatorsSection;