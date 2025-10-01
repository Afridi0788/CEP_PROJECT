
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecommendationsPanel = ({ recommendations }) => {
  const getRecommendationIcon = (type) => {
    switch (type) {
      case 'stream': return 'BookOpen';
      case 'career': return 'Briefcase';
      case 'skill': return 'Award';
      case 'course': return 'GraduationCap';
      default: return 'Lightbulb';
    }
  };

  const getRecommendationColor = (type) => {
    switch (type) {
      case 'stream': return 'bg-primary/10 text-primary';
      case 'career': return 'bg-secondary/10 text-secondary';
      case 'skill': return 'bg-accent/10 text-accent';
      case 'course': return 'bg-success/10 text-success';
      default: return 'bg-muted text-text-secondary';
    }
  };

  return (
    <div className="bg-card rounded-xl p-6 mb-6">
      <h2 className="text-xl font-semibold text-text-primary mb-6 flex items-center">
        <Icon name="Lightbulb" size={20} className="mr-2 text-accent" />
        Personalized Recommendations
      </h2>
      <div className="space-y-4">
        {recommendations?.map((rec, index) => (
          <div key={index} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-smooth">
            <div className="flex items-start space-x-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getRecommendationColor(rec?.type)}`}>
                <Icon name={getRecommendationIcon(rec?.type)} size={20} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-text-primary">{rec?.title}</h3>
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={14} className="text-warning fill-current" />
                    <span className="text-sm font-medium text-text-primary">{rec?.matchScore}%</span>
                  </div>
                </div>
                <p className="text-sm text-text-secondary mb-3">{rec?.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getRecommendationColor(rec?.type)}`}>
                      {rec?.type?.charAt(0)?.toUpperCase() + rec?.type?.slice(1)}
                    </span>
                    <span className="text-xs text-text-secondary">Based on: {rec?.basedOn}</span>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" iconName="BookmarkPlus">
                      Save
                    </Button>
                    <Link to={rec?.link}>
                      <Button variant="default" size="sm" iconName="ArrowRight">
                        Explore
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Button variant="outline" iconName="RefreshCw">
          Get More Recommendations
        </Button>
      </div>
    </div>
  );
};

export default RecommendationsPanel;