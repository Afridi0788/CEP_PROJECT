import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SessionHistory = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingSessions = [
    {
      id: 'BK1727693896680',
      counselor: {
        name: 'Dr. Priya Sharma',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
        title: 'Career Counselor & Psychologist'
      },
      date: '2025-10-01',
      time: '10:30',
      sessionType: 'Individual Session',
      duration: '45 mins',
      meetingLink: 'https://meet.google.com/abc-defg-hij',
      status: 'confirmed',
      concerns: 'Career path confusion after 12th grade. Need guidance on engineering vs medical field.',
      actionItems: []
    },
    {
      id: 'BK1727693896681',
      counselor: {
        name: 'Mr. Rajesh Kumar',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
        title: 'Industry Expert - IT & Software'
      },
      date: '2025-10-03',
      time: '15:30',
      sessionType: 'Family Session',
      duration: '60 mins',
      meetingLink: 'https://meet.google.com/xyz-uvwx-rst',
      status: 'confirmed',
      concerns: 'Family discussion about computer science career prospects and job market.',
      actionItems: []
    }
  ];

  const completedSessions = [
    {
      id: 'BK1727693896679',
      counselor: {
        name: 'Dr. Anita Desai',
        avatar: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=400&fit=crop&crop=face',
        title: 'Educational Counselor'
      },
      date: '2025-09-28',
      time: '14:00',
      sessionType: 'Individual Session',
      duration: '45 mins',
      status: 'completed',
      rating: 5,
      concerns: 'Stream selection guidance for Class 11.',
      actionItems: [
        'Research top engineering colleges in preferred cities',
        'Take aptitude test for technical subjects',
        'Attend career fair next month',
        'Schedule follow-up session in 2 weeks'
      ],
      sessionNotes: `Excellent session with clear guidance provided. Student showed strong analytical thinking and problem-solving skills. Recommended engineering stream with focus on computer science or electronics. Discussed various career paths and growth opportunities in tech industry.`
    },
    {
      id: 'BK1727693896678',
      counselor: {
        name: 'Ms. Kavita Patel',
        avatar: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop&crop=face',
        title: 'Career Development Specialist'
      },
      date: '2025-09-25',
      time: '11:00',
      sessionType: 'Follow-up Session',
      duration: '30 mins',
      status: 'completed',
      rating: 4,
      concerns: 'Follow-up on previous career assessment results.',
      actionItems: [
        'Complete personality assessment',
        'Research commerce stream subjects',
        'Connect with alumni in business field'
      ],
      sessionNotes: `Good progress since last session. Student has better clarity about interests and strengths. Discussed commerce stream options and business career paths.`
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'text-success bg-success/10';
      case 'completed':
        return 'text-primary bg-primary/10';
      case 'cancelled':
        return 'text-error bg-error/10';
      default:
        return 'text-text-secondary bg-muted';
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={14}
        color={index < rating ? "var(--color-accent)" : "var(--color-border)"}
        className={index < rating ? "fill-current" : ""}
      />
    ));
  };

  const handleJoinMeeting = (meetingLink) => {
    window.open(meetingLink, '_blank');
  };

  const handleReschedule = (sessionId) => {
    console.log('Reschedule session:', sessionId);
  };

  const handleCancel = (sessionId) => {
    console.log('Cancel session:', sessionId);
  };

  const renderUpcomingSession = (session) => (
    <div key={session?.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full overflow-hidden">
            <Image
              src={session?.counselor?.avatar}
              alt={session?.counselor?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{session?.counselor?.name}</h3>
            <p className="text-sm text-primary">{session?.counselor?.title}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(session?.status)}`}>
          {session?.status?.charAt(0)?.toUpperCase() + session?.status?.slice(1)}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Calendar" size={16} />
          <span>{new Date(session.date)?.toLocaleDateString('en-IN', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Clock" size={16} />
          <span>{session?.time} ({session?.duration})</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Users" size={16} />
          <span>{session?.sessionType}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Video" size={16} />
          <span>Google Meet</span>
        </div>
      </div>

      {session?.concerns && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-text-primary mb-2">Discussion Topics:</h4>
          <p className="text-sm text-text-secondary bg-muted p-3 rounded-lg">
            {session?.concerns}
          </p>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Calendar"
            onClick={() => handleReschedule(session?.id)}
          >
            Reschedule
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            onClick={() => handleCancel(session?.id)}
            className="text-error hover:text-error hover:bg-error/10"
          >
            Cancel
          </Button>
        </div>
        <Button
          variant="default"
          size="sm"
          iconName="Video"
          onClick={() => handleJoinMeeting(session?.meetingLink)}
          className="pulse-gentle"
        >
          Join Meeting
        </Button>
      </div>
    </div>
  );

  const renderCompletedSession = (session) => (
    <div key={session?.id} className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full overflow-hidden">
            <Image
              src={session?.counselor?.avatar}
              alt={session?.counselor?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{session?.counselor?.name}</h3>
            <p className="text-sm text-primary">{session?.counselor?.title}</p>
            {session?.rating && (
              <div className="flex items-center space-x-1 mt-1">
                {renderStars(session?.rating)}
                <span className="text-xs text-text-secondary ml-1">Your Rating</span>
              </div>
            )}
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(session?.status)}`}>
          Completed
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Calendar" size={16} />
          <span>{new Date(session.date)?.toLocaleDateString('en-IN')}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Clock" size={16} />
          <span>{session?.time} ({session?.duration})</span>
        </div>
      </div>

      {session?.sessionNotes && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-text-primary mb-2">Session Notes:</h4>
          <p className="text-sm text-text-secondary bg-canvas p-3 rounded-lg">
            {session?.sessionNotes}
          </p>
        </div>
      )}

      {session?.actionItems && session?.actionItems?.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-text-primary mb-2">Action Items:</h4>
          <ul className="space-y-2">
            {session?.actionItems?.map((item, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm text-text-secondary">
                <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <Button
          variant="outline"
          size="sm"
          iconName="Download"
        >
          Download Report
        </Button>
        <Button
          variant="ghost"
          size="sm"
          iconName="Calendar"
        >
          Book Follow-up
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text-primary">Session History</h2>
        <div className="flex items-center bg-muted rounded-lg p-1">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-smooth ${
              activeTab === 'upcoming' ?'bg-primary text-primary-foreground' :'text-text-secondary hover:text-text-primary'
            }`}
          >
            Upcoming ({upcomingSessions?.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-smooth ${
              activeTab === 'completed'
                ? 'bg-primary text-primary-foreground' :'text-text-secondary hover:text-text-primary'
            }`}
          >
            Completed ({completedSessions?.length})
          </button>
        </div>
      </div>
      <div className="space-y-4">
        {activeTab === 'upcoming' ? (
          upcomingSessions?.length > 0 ? (
            upcomingSessions?.map(renderUpcomingSession)
          ) : (
            <div className="text-center py-12">
              <Icon name="Calendar" size={48} className="text-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">No Upcoming Sessions</h3>
              <p className="text-text-secondary mb-4">Book your first counseling session to get started</p>
              <Button variant="default" iconName="Plus">
                Book Session
              </Button>
            </div>
          )
        ) : (
          completedSessions?.length > 0 ? (
            completedSessions?.map(renderCompletedSession)
          ) : (
            <div className="text-center py-12">
              <Icon name="FileText" size={48} className="text-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">No Completed Sessions</h3>
              <p className="text-text-secondary">Your session history will appear here</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default SessionHistory;