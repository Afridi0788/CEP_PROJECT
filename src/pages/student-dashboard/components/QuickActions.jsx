import React from 'react';
import { Link } from 'react-router-dom';

import Icon from '../../../components/AppIcon';

const QuickActions = () => {
  const actions = [
    {
      title: "Take Assessment",
      description: "Discover your interests & aptitude",
      icon: "Brain",
      color: "bg-primary",
      link: "/stream-selection-page"
    },
    {
      title: "Book Counseling",
      description: "Connect with career experts",
      icon: "Video",
      color: "bg-secondary",
      link: "/google-meet-counseling-page"
    },
    {
      title: "Explore Streams",
      description: "Browse career pathways",
      icon: "BookOpen",
      color: "bg-accent",
      link: "/stream-selection-page"
    },
    {
      title: "View Progress",
      description: "Track your journey",
      icon: "BarChart3",
      color: "bg-success",
      link: "#progress"
    }
  ];

  return (
    <div className="bg-card rounded-xl p-6 mb-6">
      <h2 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
        <Icon name="Zap" size={20} className="mr-2 text-accent" />
        Quick Actions
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions?.map((action, index) => (
          <Link key={index} to={action?.link} className="group">
            <div className="bg-muted hover:bg-muted/80 rounded-lg p-4 transition-smooth hover-lift">
              <div className={`w-12 h-12 ${action?.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <Icon name={action?.icon} size={20} color="white" />
              </div>
              <h3 className="font-semibold text-text-primary mb-1">{action?.title}</h3>
              <p className="text-sm text-text-secondary">{action?.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;