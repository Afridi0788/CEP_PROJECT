import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StreamCard = ({ stream, onCompare, isComparing, onViewDetails }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getSalaryColor = (range) => {
    if (range?.includes('15+')) return 'text-emerald-600';
    if (range?.includes('10-15')) return 'text-blue-600';
    if (range?.includes('5-10')) return 'text-amber-600';
    return 'text-gray-600';
  };

  const getDemandColor = (demand) => {
    if (demand === 'High') return 'bg-emerald-100 text-emerald-800';
    if (demand === 'Medium') return 'bg-amber-100 text-amber-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-lg ${stream?.color} flex items-center justify-center`}>
            <Icon name={stream?.icon} size={24} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">{stream?.name}</h3>
            <p className="text-sm text-text-secondary">{stream?.category}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={isComparing ? "default" : "outline"}
            size="sm"
            iconName={isComparing ? "Check" : "Plus"}
            onClick={() => onCompare(stream)}
            className="text-xs"
          >
            {isComparing ? "Added" : "Compare"}
          </Button>
        </div>
      </div>
      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-muted rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Icon name="TrendingUp" size={16} className="text-primary" />
            <span className="text-xs font-medium text-text-secondary">Avg. Salary</span>
          </div>
          <p className={`text-sm font-semibold ${getSalaryColor(stream?.avgSalary)}`}>
            ₹{stream?.avgSalary} LPA
          </p>
        </div>
        <div className="bg-muted rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Icon name="Users" size={16} className="text-primary" />
            <span className="text-xs font-medium text-text-secondary">Job Demand</span>
          </div>
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDemandColor(stream?.jobDemand)}`}>
            {stream?.jobDemand}
          </span>
        </div>
      </div>
      {/* Description */}
      <p className="text-sm text-text-secondary mb-4 line-clamp-2">
        {stream?.description}
      </p>
      {/* Key Skills Preview */}
      <div className="mb-4">
        <h4 className="text-xs font-medium text-text-secondary mb-2">Key Skills Required</h4>
        <div className="flex flex-wrap gap-1">
          {stream?.keySkills?.slice(0, 3)?.map((skill, index) => (
            <span key={index} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
              {skill}
            </span>
          ))}
          {stream?.keySkills?.length > 3 && (
            <span className="text-xs text-text-secondary">+{stream?.keySkills?.length - 3} more</span>
          )}
        </div>
      </div>
      {/* Expandable Section */}
      {isExpanded && (
        <div className="border-t border-border pt-4 space-y-4">
          {/* Career Roles */}
          <div>
            <h4 className="text-sm font-medium text-text-primary mb-2">Popular Career Roles</h4>
            <div className="grid grid-cols-1 gap-2">
              {stream?.careerRoles?.map((role, index) => (
                <div key={index} className="flex items-center justify-between bg-muted rounded-lg p-2">
                  <span className="text-sm text-text-primary">{role?.title}</span>
                  <span className="text-xs text-text-secondary">₹{role?.salary} LPA</span>
                </div>
              ))}
            </div>
          </div>

          {/* Education Requirements */}
          <div>
            <h4 className="text-sm font-medium text-text-primary mb-2">Education Path</h4>
            <div className="space-y-2">
              {stream?.educationPath?.map((step, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-medium">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{step?.level}</p>
                    <p className="text-xs text-text-secondary">{step?.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Growth Projection */}
          <div>
            <h4 className="text-sm font-medium text-text-primary mb-2">5-Year Growth Outlook</h4>
            <div className="bg-muted rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-secondary">Job Growth Rate</span>
                <span className="text-sm font-semibold text-emerald-600">+{stream?.growthRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-emerald-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${Math.min(stream?.growthRate, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex-1"
        >
          {isExpanded ? "Show Less" : "View Details"}
        </Button>
        <Button
          variant="outline"
          size="sm"
          iconName="ExternalLink"
          onClick={() => onViewDetails(stream)}
        >
          Explore
        </Button>
      </div>
    </div>
  );
};

export default StreamCard;