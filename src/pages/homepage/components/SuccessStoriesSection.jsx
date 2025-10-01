import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SuccessStoriesSection = () => {
  const [activeStory, setActiveStory] = useState(0);

  const successStories = [
    {
      id: 1,
      name: "Priya Sharma",
      age: 18,
      location: "Mumbai, Maharashtra",
      beforeImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      afterImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      beforeStatus: "Confused about career direction",
      afterStatus: "Computer Science Engineering Student at IIT Delhi",
      timeline: "6 months",
      beforeScore: "65%",
      afterScore: "94%",
      improvement: "+29%",
      story: `I was completely lost after 10th grade. My parents wanted me to pursue medicine, but I wasn't sure. CareerCompass helped me discover my passion for technology through their comprehensive assessments. The counseling sessions were game-changing!`,
      achievements: [
        "JEE Main: 99.2 percentile",
        "JEE Advanced: AIR 847",
        "Secured admission in IIT Delhi",
        "Won National Coding Championship"
      ],
      testimonialVideo: "https://example.com/video1.mp4"
    },
    {
      id: 2,
      name: "Arjun Patel",
      age: 17,
      location: "Ahmedabad, Gujarat",
      beforeImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      afterImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      beforeStatus: "Struggling with science subjects",
      afterStatus: "Commerce Stream Topper & CA Foundation Cleared",
      timeline: "8 months",
      beforeScore: "58%",
      afterScore: "91%",
      improvement: "+33%",
      story: `I was forcing myself into science stream because of peer pressure. CareerCompass assessments revealed my natural aptitude for commerce and finance. Today, I'm the commerce stream topper and have cleared CA Foundation with distinction.`,
      achievements: [
        "Commerce Stream Topper: 91%",
        "CA Foundation: 89.2%",
        "National Commerce Olympiad Winner",
        "Internship at Big 4 Consulting Firm"
      ],
      testimonialVideo: "https://example.com/video2.mp4"
    },
    {
      id: 3,
      name: "Sneha Reddy",
      age: 16,
      location: "Hyderabad, Telangana",
      beforeImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      afterImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      beforeStatus: "Low confidence in academics",
      afterStatus: "NEET Qualifier & Medical College Admission",
      timeline: "12 months",
      beforeScore: "62%",
      afterScore: "96%",
      improvement: "+34%",
      story: `I had average grades and thought medical was impossible for me. The personalized study plan and regular mentoring from CareerCompass transformed my approach to learning. I not only cleared NEET but got into my dream medical college!`,
      achievements: [
        "NEET Score: 680/720",
        "All India Rank: 1,247",
        "MBBS Admission in AIIMS",
        "State Biology Olympiad Gold Medal"
      ],
      testimonialVideo: "https://example.com/video3.mp4"
    }
  ];

  const nextStory = () => {
    setActiveStory((prev) => (prev + 1) % successStories?.length);
  };

  const prevStory = () => {
    setActiveStory((prev) => (prev - 1 + successStories?.length) % successStories?.length);
  };

  const currentStory = successStories?.[activeStory];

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
          <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Trophy" size={16} />
            <span>Success Transformations</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Real Students, Real{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
              Transformations
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how CareerCompass has helped thousands of students transform confusion into clarity 
            and achieve their dream careers with measurable results.
          </p>
        </motion.div>

        {/* Main Story Display */}
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStory}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-floating p-8 lg:p-12"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Before/After Comparison */}
                <div className="space-y-8">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{currentStory?.name}</h3>
                    <p className="text-gray-600">{currentStory?.age} years • {currentStory?.location}</p>
                    <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mt-2">
                      <Icon name="Clock" size={14} />
                      <span>Transformation in {currentStory?.timeline}</span>
                    </div>
                  </div>

                  {/* Before/After Images */}
                  <div className="flex justify-center items-center space-x-8">
                    <div className="text-center">
                      <div className="relative mb-3">
                        <Image
                          src={currentStory?.beforeImage}
                          alt={`${currentStory?.name} before`}
                          className="w-20 h-20 rounded-full object-cover border-4 border-red-200"
                        />
                        <div className="absolute -bottom-2 -right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold">
                          {currentStory?.beforeScore}
                        </div>
                      </div>
                      <p className="text-sm text-red-600 font-medium">BEFORE</p>
                      <p className="text-xs text-gray-500 mt-1">{currentStory?.beforeStatus}</p>
                    </div>

                    <div className="flex flex-col items-center">
                      <Icon name="ArrowRight" size={24} className="text-blue-600 mb-2" />
                      <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">
                        {currentStory?.improvement}
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="relative mb-3">
                        <Image
                          src={currentStory?.afterImage}
                          alt={`${currentStory?.name} after`}
                          className="w-20 h-20 rounded-full object-cover border-4 border-green-200"
                        />
                        <div className="absolute -bottom-2 -right-2 bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold">
                          {currentStory?.afterScore}
                        </div>
                      </div>
                      <p className="text-sm text-green-600 font-medium">AFTER</p>
                      <p className="text-xs text-gray-500 mt-1">{currentStory?.afterStatus}</p>
                    </div>
                  </div>

                  {/* Story Quote */}
                  <blockquote className="text-center">
                    <Icon name="Quote" size={32} className="text-blue-200 mx-auto mb-4" />
                    <p className="text-gray-700 italic text-lg leading-relaxed">
                      "{currentStory?.story}"
                    </p>
                  </blockquote>
                </div>

                {/* Achievements & Metrics */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <Icon name="Award" size={20} className="text-yellow-500 mr-2" />
                      Key Achievements
                    </h4>
                    <div className="space-y-3">
                      {currentStory?.achievements?.map((achievement, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center space-x-3 bg-green-50 p-3 rounded-lg"
                        >
                          <Icon name="CheckCircle" size={16} className="text-green-600 flex-shrink-0" />
                          <span className="text-gray-800 font-medium">{achievement}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Video Testimonial */}
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                      <h5 className="font-bold text-gray-900">Video Testimonial</h5>
                      <Icon name="Play" size={20} className="text-blue-600" />
                    </div>
                    <div className="bg-gray-200 rounded-lg h-32 flex items-center justify-center">
                      <Button variant="outline" iconName="Play" iconPosition="left">
                        Watch Story
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronLeft"
              onClick={prevStory}
              className="w-12 h-12"
            />
            
            <div className="flex space-x-2">
              {successStories?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveStory(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === activeStory ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              iconName="ChevronRight"
              onClick={nextStory}
              className="w-12 h-12"
            />
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 mb-6">
            Ready to write your own success story?
          </p>
          <Button
            variant="default"
            size="lg"
            iconName="Rocket"
            iconPosition="left"
            className="pulse-gentle"
          >
            Start Your Transformation
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default SuccessStoriesSection;