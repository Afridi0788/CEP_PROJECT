import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CounselorCard = ({ counselor, onBookSession, onViewProfile }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        color={index < Math.floor(rating) ? "var(--color-accent)" : "var(--color-border)"}
        className={index < Math.floor(rating) ? "fill-current" : ""}
      />
    ));
  };

  const renderSpecializations = (specializations) => {
    return specializations?.slice(0, 3)?.map((spec, index) => (
      <span
        key={index}
        className="inline-block px-2 py-1 text-xs font-medium bg-muted text-text-secondary rounded-full"
      >
        {spec}
      </span>
    ));
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-smooth hover-lift">
      <div className="flex items-start space-x-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-muted">
            <Image
              src={counselor?.avatar}
              alt={counselor?.name}
              className="w-full h-full object-cover"
            />
          </div>
          {counselor?.isOnline && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full border-2 border-card flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-1">
                {counselor?.name}
              </h3>
              <p className="text-sm text-primary font-medium mb-2">
                {counselor?.title}
              </p>
            </div>
            <div className="flex items-center space-x-1">
              {renderStars(counselor?.rating)}
              <span className="text-sm text-text-secondary ml-1">
                ({counselor?.reviewCount})
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-sm text-text-secondary mb-3">
            <div className="flex items-center space-x-1">
              <Icon name="GraduationCap" size={14} />
              <span>{counselor?.experience} years</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={14} />
              <span>{counselor?.studentsHelped}+ students</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="MapPin" size={14} />
              <span>{counselor?.location}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {renderSpecializations(counselor?.specializations)}
            {counselor?.specializations?.length > 3 && (
              <span className="text-xs text-text-secondary">
                +{counselor?.specializations?.length - 3} more
              </span>
            )}
          </div>

          <p className="text-sm text-text-secondary mb-4 line-clamp-2">
            {counselor?.bio}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-sm">
                <span className="text-text-secondary">Next available:</span>
                <span className="text-text-primary font-medium ml-1">
                  {counselor?.nextAvailable}
                </span>
              </div>
              <div className="text-sm">
                <span className="text-text-secondary">Fee:</span>
                <span className="text-primary font-semibold ml-1">
                  ₹{counselor?.sessionFee}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Eye"
                onClick={() => onViewProfile(counselor)}
              >
                Profile
              </Button>
              <Button
                variant="default"
                size="sm"
                iconName="Calendar"
                onClick={() => onBookSession(counselor)}
                disabled={!counselor?.isAvailable}
              >
                {counselor?.isAvailable ? 'Book Session' : 'Unavailable'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounselorCard;