import React from 'react';
import Icon from '../../../components/AppIcon';

const AchievementsBadges = ({ achievements }) => {
  const getBadgeColor = (category) => {
    switch (category) {
      case 'assessment': return 'bg-primary text-primary-foreground';
      case 'streak': return 'bg-accent text-accent-foreground';
      case 'milestone': return 'bg-secondary text-secondary-foreground';
      case 'improvement': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-text-primary';
    }
  };

  const getBadgeIcon = (category) => {
    switch (category) {
      case 'assessment': return 'Brain';
      case 'streak': return 'Flame';
      case 'milestone': return 'Trophy';
      case 'improvement': return 'TrendingUp';
      default: return 'Award';
    }
  };

  return (
    <div className="bg-card rounded-xl p-6 mb-6">
      <h2 className="text-xl font-semibold text-text-primary mb-6 flex items-center">
        <Icon name="Award" size={20} className="mr-2 text-accent" />
        Achievements & Badges
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {achievements?.map((achievement, index) => (
          <div 
            key={index} 
            className={`achievement-badge rounded-lg p-4 text-center cursor-pointer ${getBadgeColor(achievement?.category)} ${achievement?.unlocked ? '' : 'opacity-50 grayscale'}`}
            title={achievement?.description}
          >
            <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center">
              <Icon 
                name={getBadgeIcon(achievement?.category)} 
                size={24} 
                color={achievement?.unlocked ? "currentColor" : "#9CA3AF"}
              />
            </div>
            <h3 className="font-semibold text-sm mb-1">{achievement?.title}</h3>
            <p className="text-xs opacity-80">{achievement?.subtitle}</p>
            {achievement?.progress && (
              <div className="mt-2">
                <div className="w-full bg-white/20 rounded-full h-1.5">
                  <div 
                    className="bg-white h-1.5 rounded-full transition-all duration-500"
                    style={{ width: `${achievement?.progress}%` }}
                  ></div>
                </div>
                <span className="text-xs opacity-80 mt-1 block">{achievement?.progress}%</span>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-muted rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-text-primary">Next Achievement</h3>
            <p className="text-sm text-text-secondary">Complete 5 more assessments to unlock "Assessment Master"</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">3/5</div>
            <p className="text-xs text-text-secondary">Progress</p>
          </div>
        </div>
        <div className="mt-3">
          <div className="w-full bg-border rounded-full h-2">
            <div className="bg-primary h-2 rounded-full transition-all duration-500" style={{ width: '60%' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsBadges;