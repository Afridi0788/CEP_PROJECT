import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UpcomingSchedule = ({ schedule }) => {
  const getEventIcon = (type) => {
    switch (type) {
      case 'counseling': return 'Video';
      case 'assessment': return 'FileText';
      case 'deadline': return 'AlertCircle';
      case 'webinar': return 'Users';
      default: return 'Calendar';
    }
  };

  const getEventColor = (type) => {
    switch (type) {
      case 'counseling': return 'border-l-secondary bg-secondary/5';
      case 'assessment': return 'border-l-primary bg-primary/5';
      case 'deadline': return 'border-l-error bg-error/5';
      case 'webinar': return 'border-l-accent bg-accent/5';
      default: return 'border-l-muted bg-muted/5';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow?.setDate(tomorrow?.getDate() + 1);

    if (date?.toDateString() === today?.toDateString()) {
      return 'Today';
    } else if (date?.toDateString() === tomorrow?.toDateString()) {
      return 'Tomorrow';
    } else {
      return date?.toLocaleDateString('en-IN', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const formatTime = (dateString) => {
    return new Date(dateString)?.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="bg-card rounded-xl p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text-primary flex items-center">
          <Icon name="Calendar" size={20} className="mr-2 text-primary" />
          Upcoming Schedule
        </h2>
        <Link to="/google-meet-counseling-page">
          <Button variant="outline" size="sm" iconName="Plus">
            Schedule Session
          </Button>
        </Link>
      </div>
      <div className="space-y-4">
        {schedule?.map((event, index) => (
          <div key={index} className={`border-l-4 rounded-r-lg p-4 ${getEventColor(event?.type)}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-card rounded-lg flex items-center justify-center">
                  <Icon name={getEventIcon(event?.type)} size={18} className="text-text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">{event?.title}</h3>
                  <p className="text-sm text-text-secondary">{event?.description}</p>
                  <div className="flex items-center space-x-4 mt-1">
                    <div className="flex items-center space-x-1">
                      <Icon name="Calendar" size={12} className="text-text-secondary" />
                      <span className="text-xs text-text-secondary">{formatDate(event?.datetime)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={12} className="text-text-secondary" />
                      <span className="text-xs text-text-secondary">{formatTime(event?.datetime)}</span>
                    </div>
                    {event?.duration && (
                      <div className="flex items-center space-x-1">
                        <Icon name="Timer" size={12} className="text-text-secondary" />
                        <span className="text-xs text-text-secondary">{event?.duration}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                {event?.type === 'counseling' && (
                  <Button variant="default" size="sm" iconName="Video">
                    Join
                  </Button>
                )}
                {event?.type === 'assessment' && (
                  <Button variant="default" size="sm" iconName="Play">
                    Start
                  </Button>
                )}
                <Button variant="outline" size="sm" iconName="Bell">
                  Remind
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {schedule?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="CalendarX" size={48} className="text-text-secondary mx-auto mb-4" />
          <p className="text-text-secondary mb-4">No upcoming events scheduled.</p>
          <Link to="/google-meet-counseling-page">
            <Button variant="default" iconName="Plus">
              Schedule Your First Session
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default UpcomingSchedule;