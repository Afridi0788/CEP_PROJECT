
import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const DashboardHeader = ({ student }) => {
  return (
    <div className="bg-gradient-to-r from-primary to-secondary p-6 rounded-xl text-white mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Image
              src={student?.avatar}
              alt={student?.name}
              className="w-16 h-16 rounded-full border-4 border-white/20"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full border-2 border-white flex items-center justify-center">
              <Icon name="Check" size={12} color="white" />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold">{student?.name}</h1>
            <p className="text-white/80">{student?.class} • {student?.school}</p>
            <div className="flex items-center space-x-2 mt-1">
              <Icon name="MapPin" size={14} color="white" />
              <span className="text-sm text-white/70">{student?.location}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold">{student?.overallScore}%</div>
          <p className="text-white/80 text-sm">Overall Progress</p>
          <div className="flex items-center space-x-1 mt-1">
            <Icon name="TrendingUp" size={14} color="white" />
            <span className="text-sm">+{student?.improvement}% this month</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;