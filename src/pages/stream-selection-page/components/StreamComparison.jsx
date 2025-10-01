import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StreamComparison = ({ streams, onClose }) => {
  const comparisonMetrics = [
    { key: 'avgSalary', label: 'Average Salary', icon: 'TrendingUp', format: (value) => `₹${value} LPA` },
    { key: 'jobDemand', label: 'Job Market Demand', icon: 'Users', format: (value) => value },
    { key: 'growthRate', label: '5-Year Growth', icon: 'BarChart3', format: (value) => `+${value}%` },
    { key: 'educationDuration', label: 'Education Duration', icon: 'Clock', format: (value) => value },
    { key: 'difficultyLevel', label: 'Difficulty Level', icon: 'Target', format: (value) => value }
  ];

  const getMetricColor = (metric, value) => {
    switch (metric) {
      case 'avgSalary':
        if (value?.includes('15+')) return 'text-emerald-600';
        if (value?.includes('10-15')) return 'text-blue-600';
        return 'text-amber-600';
      case 'jobDemand':
        if (value === 'High') return 'text-emerald-600';
        if (value === 'Medium') return 'text-amber-600';
        return 'text-red-600';
      case 'growthRate':
        const rate = parseInt(value);
        if (rate >= 20) return 'text-emerald-600';
        if (rate >= 10) return 'text-blue-600';
        return 'text-amber-600';
      default:
        return 'text-text-primary';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <Icon name="GitCompare" size={24} className="text-primary" />
            <h2 className="text-xl font-semibold text-text-primary">Stream Comparison</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            onClick={onClose}
            className="text-text-secondary hover:text-primary"
          />
        </div>

        {/* Comparison Table */}
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 text-text-secondary font-medium">Criteria</th>
                  {streams?.map((stream) => (
                    <th key={stream?.id} className="text-center py-4 px-4 min-w-48">
                      <div className="flex flex-col items-center space-y-2">
                        <div className={`w-12 h-12 rounded-lg ${stream?.color} flex items-center justify-center`}>
                          <Icon name={stream?.icon} size={24} color="white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-text-primary">{stream?.name}</h3>
                          <p className="text-sm text-text-secondary">{stream?.category}</p>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonMetrics?.map((metric) => (
                  <tr key={metric?.key} className="border-b border-border hover:bg-muted/50">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <Icon name={metric?.icon} size={16} className="text-primary" />
                        <span className="font-medium text-text-primary">{metric?.label}</span>
                      </div>
                    </td>
                    {streams?.map((stream) => (
                      <td key={stream?.id} className="py-4 px-4 text-center">
                        <span className={`font-semibold ${getMetricColor(metric?.key, stream?.[metric?.key])}`}>
                          {metric?.format(stream?.[metric?.key])}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Detailed Comparison Sections */}
          <div className="mt-8 space-y-8">
            {/* Career Roles Comparison */}
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center space-x-2">
                <Icon name="Briefcase" size={20} />
                <span>Popular Career Roles</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {streams?.map((stream) => (
                  <div key={stream?.id} className="bg-muted rounded-lg p-4">
                    <h4 className="font-medium text-text-primary mb-3 flex items-center space-x-2">
                      <div className={`w-6 h-6 rounded ${stream?.color} flex items-center justify-center`}>
                        <Icon name={stream?.icon} size={12} color="white" />
                      </div>
                      <span>{stream?.name}</span>
                    </h4>
                    <div className="space-y-2">
                      {stream?.careerRoles?.slice(0, 4)?.map((role, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <span className="text-text-primary">{role?.title}</span>
                          <span className="text-text-secondary">₹{role?.salary} LPA</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Comparison */}
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center space-x-2">
                <Icon name="Zap" size={20} />
                <span>Key Skills Required</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {streams?.map((stream) => (
                  <div key={stream?.id} className="bg-muted rounded-lg p-4">
                    <h4 className="font-medium text-text-primary mb-3 flex items-center space-x-2">
                      <div className={`w-6 h-6 rounded ${stream?.color} flex items-center justify-center`}>
                        <Icon name={stream?.icon} size={12} color="white" />
                      </div>
                      <span>{stream?.name}</span>
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {stream?.keySkills?.map((skill, index) => (
                        <span key={index} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              iconName="Download"
              iconPosition="left"
              className="flex-1"
            >
              Download Comparison
            </Button>
            <Button
              variant="default"
              iconName="Calendar"
              iconPosition="left"
              className="flex-1"
            >
              Schedule Counseling
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreamComparison;