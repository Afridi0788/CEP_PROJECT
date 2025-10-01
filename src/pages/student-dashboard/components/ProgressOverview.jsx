import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressOverview = ({ progressData }) => {
  const CircularProgress = ({ percentage, size = 80, strokeWidth = 8, color = "var(--color-primary)" }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDasharray = `${circumference} ${circumference}`;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          className="progress-ring"
          width={size}
          height={size}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#E5E7EB"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <circle
            className="progress-ring-fill"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-text-primary">{percentage}%</span>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-card rounded-xl p-6 mb-6">
      <h2 className="text-xl font-semibold text-text-primary mb-6 flex items-center">
        <Icon name="Target" size={20} className="mr-2 text-primary" />
        Progress Overview
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {progressData?.map((item, index) => (
          <div key={index} className="text-center">
            <CircularProgress 
              percentage={item?.percentage} 
              color={item?.color}
            />
            <h3 className="font-semibold text-text-primary mt-3 mb-1">{item?.title}</h3>
            <p className="text-sm text-text-secondary">{item?.description}</p>
            <div className="flex items-center justify-center space-x-1 mt-2">
              <Icon name="TrendingUp" size={14} className="text-success" />
              <span className="text-sm text-success">+{item?.improvement}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressOverview;