import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CareerPathwayMap = ({ stream, onClose }) => {
  const [selectedPath, setSelectedPath] = useState(0);

  const pathwaySteps = [
    {
      phase: "Foundation",
      duration: "Classes 11-12",
      title: "Build Strong Fundamentals",
      description: "Focus on core subjects and develop foundational skills",
      requirements: stream?.foundationRequirements || [
        "Strong academic performance in relevant subjects",
        "Develop basic skills through projects and activities",
        "Participate in related competitions and events"
      ],
      icon: "BookOpen"
    },
    {
      phase: "Education",
      duration: stream?.educationPath?.[0]?.duration || "3-4 years",
      title: stream?.educationPath?.[0]?.level || "Bachelor's Degree",
      description: "Pursue formal education in your chosen field",
      requirements: [
        `Entrance exam preparation and qualification`,
        `Choose specialization based on career goals`,
        `Maintain good academic standing`
      ],
      icon: "GraduationCap"
    },
    {
      phase: "Skill Development",
      duration: "Ongoing",
      title: "Master Key Skills",
      description: "Develop industry-relevant skills and gain practical experience",
      requirements: stream?.keySkills?.slice(0, 4)?.map(skill => `Master ${skill}`),
      icon: "Zap"
    },
    {
      phase: "Experience",
      duration: "1-2 years",
      title: "Gain Practical Experience",
      description: "Apply your knowledge through internships and entry-level positions",
      requirements: [
        "Complete relevant internships",
        "Build a strong portfolio/resume",
        "Network with industry professionals"
      ],
      icon: "Briefcase"
    },
    {
      phase: "Career Growth",
      duration: "3-5 years",
      title: "Advance Your Career",
      description: "Take on leadership roles and specialize in your area of expertise",
      requirements: [
        "Pursue advanced certifications",
        "Take on challenging projects",
        "Mentor junior professionals"
      ],
      icon: "TrendingUp"
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-lg ${stream?.color} flex items-center justify-center`}>
              <Icon name={stream?.icon} size={20} color="white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-text-primary">{stream?.name} Career Pathway</h2>
              <p className="text-sm text-text-secondary">Your journey from student to professional</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            onClick={onClose}
            className="text-text-secondary hover:text-primary"
          />
        </div>

        <div className="p-6">
          {/* Timeline Navigation */}
          <div className="flex items-center justify-center mb-8 overflow-x-auto">
            <div className="flex items-center space-x-2 min-w-max">
              {pathwaySteps?.map((step, index) => (
                <React.Fragment key={index}>
                  <button
                    onClick={() => setSelectedPath(index)}
                    className={`flex flex-col items-center space-y-2 p-3 rounded-lg transition-all ${
                      selectedPath === index 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted text-text-secondary hover:bg-primary/10 hover:text-primary'
                    }`}
                  >
                    <Icon name={step?.icon} size={20} />
                    <span className="text-xs font-medium">{step?.phase}</span>
                  </button>
                  {index < pathwaySteps?.length - 1 && (
                    <div className="w-8 h-0.5 bg-border"></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Selected Step Details */}
          <div className="bg-muted rounded-xl p-6 mb-6">
            <div className="flex items-start space-x-4">
              <div className={`w-12 h-12 rounded-lg ${selectedPath <= 2 ? 'bg-primary' : 'bg-secondary'} flex items-center justify-center flex-shrink-0`}>
                <Icon name={pathwaySteps?.[selectedPath]?.icon} size={24} color="white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-text-primary">
                    {pathwaySteps?.[selectedPath]?.title}
                  </h3>
                  <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded-full">
                    {pathwaySteps?.[selectedPath]?.duration}
                  </span>
                </div>
                <p className="text-text-secondary mb-4">
                  {pathwaySteps?.[selectedPath]?.description}
                </p>
                
                <div>
                  <h4 className="text-sm font-medium text-text-primary mb-2">Key Requirements:</h4>
                  <ul className="space-y-1">
                    {pathwaySteps?.[selectedPath]?.requirements?.map((req, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-text-secondary">
                        <Icon name="CheckCircle" size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Career Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
              <h4 className="font-medium text-emerald-800 mb-2 flex items-center space-x-2">
                <Icon name="Target" size={16} />
                <span>Career Opportunities</span>
              </h4>
              <div className="space-y-1">
                {stream?.careerRoles?.slice(0, 3)?.map((role, index) => (
                  <div key={index} className="text-sm text-emerald-700">
                    • {role?.title}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-800 mb-2 flex items-center space-x-2">
                <Icon name="TrendingUp" size={16} />
                <span>Expected Outcomes</span>
              </h4>
              <div className="space-y-1 text-sm text-blue-700">
                <div>• Average Salary: ₹{stream?.avgSalary} LPA</div>
                <div>• Job Growth: +{stream?.growthRate}% (5 years)</div>
                <div>• Market Demand: {stream?.jobDemand}</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              iconName="Download"
              iconPosition="left"
              className="flex-1"
            >
              Download Pathway Guide
            </Button>
            <Button
              variant="default"
              iconName="Calendar"
              iconPosition="left"
              className="flex-1"
            >
              Schedule Career Counseling
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerPathwayMap;