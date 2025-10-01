import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import DashboardHeader from './components/DashboardHeader';
import QuickActions from './components/QuickActions';
import ProgressOverview from './components/ProgressOverview';
import TestHistory from './components/TestHistory';
import RecommendationsPanel from './components/RecommendationsPanel';
import AchievementsBadges from './components/AchievementsBadges';
import UpcomingSchedule from './components/UpcomingSchedule';
import GoalTracker from './components/GoalTracker';

const StudentDashboard = () => {
  const [goals, setGoals] = useState([]);

  // Mock student data
  const studentData = {
    name: "Arjun Sharma",
    class: "Class 11 - Science",
    school: "Delhi Public School",
    location: "New Delhi, India",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    overallScore: 78,
    improvement: 12
  };

  // Mock progress data
  const progressData = [
    {
      title: "Career Clarity",
      description: "Understanding of career paths",
      percentage: 85,
      color: "var(--color-primary)",
      improvement: 15
    },
    {
      title: "Skill Assessment",
      description: "Aptitude & personality tests",
      percentage: 72,
      color: "var(--color-secondary)",
      improvement: 8
    },
    {
      title: "Goal Achievement",
      description: "Progress towards targets",
      percentage: 64,
      color: "var(--color-accent)",
      improvement: 22
    }
  ];

  // Mock test history
  const testHistory = [
    {
      name: "Engineering Aptitude Test",
      description: "Comprehensive assessment for engineering streams",
      category: "aptitude",
      status: "completed",
      date: "25 Sep 2024",
      duration: "45 mins",
      score: 82
    },
    {
      name: "Personality Assessment",
      description: "MBTI-based personality evaluation",
      category: "personality",
      status: "completed",
      date: "22 Sep 2024",
      duration: "30 mins",
      score: 78
    },
    {
      name: "Medical Stream Evaluation",
      description: "Assessment for medical career paths",
      category: "aptitude",
      status: "in-progress",
      date: "30 Sep 2024",
      duration: "60 mins"
    },
    {
      name: "Commerce Aptitude Test",
      description: "Business and commerce stream assessment",
      category: "aptitude",
      status: "scheduled",
      date: "05 Oct 2024",
      duration: "40 mins"
    },
    {
      name: "Creative Skills Assessment",
      description: "Evaluation of artistic and creative abilities",
      category: "skill",
      status: "scheduled",
      date: "08 Oct 2024",
      duration: "35 mins"
    }
  ];

  // Mock recommendations
  const recommendations = [
    {
      title: "Computer Science Engineering",
      description: "Based on your strong performance in logical reasoning and mathematics, CSE could be an excellent fit for your analytical mindset.",
      type: "stream",
      matchScore: 92,
      basedOn: "Aptitude Test Results",
      link: "/stream-selection-page"
    },
    {
      title: "Software Developer Career Path",
      description: "Your programming aptitude and problem-solving skills align perfectly with software development roles in the tech industry.",
      type: "career",
      matchScore: 88,
      basedOn: "Personality Assessment",
      link: "/stream-selection-page"
    },
    {
      title: "Python Programming Course",
      description: "Enhance your coding skills with this beginner-friendly Python course, perfect for building a strong foundation.",
      type: "course",
      matchScore: 85,
      basedOn: "Interest Profile",
      link: "/stream-selection-page"
    },
    {
      title: "Data Analysis Skills",
      description: "Develop analytical skills that are highly valued across multiple career paths including engineering and business.",
      type: "skill",
      matchScore: 80,
      basedOn: "Career Goals",
      link: "/stream-selection-page"
    }
  ];

  // Mock achievements
  const achievements = [
    {
      title: "First Assessment",
      subtitle: "Completed first test",
      category: "assessment",
      unlocked: true
    },
    {
      title: "Week Streak",
      subtitle: "7 days active",
      category: "streak",
      unlocked: true
    },
    {
      title: "High Scorer",
      subtitle: "80%+ in test",
      category: "assessment",
      unlocked: true
    },
    {
      title: "Goal Setter",
      subtitle: "Set first goal",
      category: "milestone",
      unlocked: false,
      progress: 0
    },
    {
      title: "Improvement Star",
      subtitle: "20% improvement",
      category: "improvement",
      unlocked: false,
      progress: 60
    },
    {
      title: "Counseling Pro",
      subtitle: "5 sessions completed",
      category: "milestone",
      unlocked: false,
      progress: 40
    },
    {
      title: "Stream Explorer",
      subtitle: "Explored 10 streams",
      category: "assessment",
      unlocked: false,
      progress: 70
    },
    {
      title: "Monthly Champion",
      subtitle: "Top performer",
      category: "streak",
      unlocked: false,
      progress: 25
    }
  ];

  // Mock schedule
  const schedule = [
    {
      title: "Career Counseling Session",
      description: "One-on-one session with Dr. Priya Mehta",
      type: "counseling",
      datetime: "2024-10-01T14:00:00",
      duration: "45 mins"
    },
    {
      title: "Engineering Aptitude Test",
      description: "Comprehensive engineering stream assessment",
      type: "assessment",
      datetime: "2024-10-02T10:00:00",
      duration: "60 mins"
    },
    {
      title: "Stream Selection Deadline",
      description: "Final date for stream preference submission",
      type: "deadline",
      datetime: "2024-10-05T23:59:00"
    },
    {
      title: "Career Guidance Webinar",
      description: "Future of Technology Careers",
      type: "webinar",
      datetime: "2024-10-03T16:00:00",
      duration: "90 mins"
    }
  ];

  // Initialize goals from localStorage or default
  useEffect(() => {
    const savedGoals = localStorage.getItem('studentGoals');
    if (savedGoals) {
      setGoals(JSON.parse(savedGoals));
    } else {
      const defaultGoals = [
        {
          id: 1,
          title: "Complete All Aptitude Tests",
          description: "Finish all remaining aptitude assessments to get comprehensive career recommendations",
          category: "academic",
          targetDate: "2024-10-15",
          progress: 60,
          createdAt: "2024-09-20T10:00:00"
        },
        {
          id: 2,
          title: "Attend 3 Counseling Sessions",
          description: "Schedule and complete counseling sessions with career experts",
          category: "career",
          targetDate: "2024-10-30",
          progress: 33,
          createdAt: "2024-09-22T14:30:00"
        },
        {
          id: 3,
          title: "Improve Math Skills",
          description: "Focus on strengthening mathematical concepts for engineering streams",
          category: "skill",
          targetDate: "2024-11-15",
          progress: 25,
          createdAt: "2024-09-25T09:15:00"
        }
      ];
      setGoals(defaultGoals);
      localStorage.setItem('studentGoals', JSON.stringify(defaultGoals));
    }
  }, []);

  const handleAddGoal = (newGoal) => {
    const updatedGoals = [...goals, newGoal];
    setGoals(updatedGoals);
    localStorage.setItem('studentGoals', JSON.stringify(updatedGoals));
  };

  const handleUpdateGoal = (goalId, updates) => {
    const updatedGoals = goals?.map(goal => 
      goal?.id === goalId ? { ...goal, ...updates } : goal
    );
    setGoals(updatedGoals);
    localStorage.setItem('studentGoals', JSON.stringify(updatedGoals));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Dashboard Header */}
          <DashboardHeader student={studentData} />

          {/* Quick Actions */}
          <QuickActions />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Progress Overview */}
              <ProgressOverview progressData={progressData} />

              {/* Test History */}
              <TestHistory testHistory={testHistory} />

              {/* Recommendations */}
              <RecommendationsPanel recommendations={recommendations} />
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Achievements */}
              <AchievementsBadges achievements={achievements} />

              {/* Upcoming Schedule */}
              <UpcomingSchedule schedule={schedule} />

              {/* Goal Tracker */}
              <GoalTracker 
                goals={goals}
                onAddGoal={handleAddGoal}
                onUpdateGoal={handleUpdateGoal}
              />
            </div>
          </div>

          {/* Bottom Section - Additional Widgets */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Performance Analytics Widget */}
            <div className="bg-card rounded-xl p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Performance Analytics</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Tests Completed</span>
                  <span className="font-semibold text-text-primary">12/15</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Average Score</span>
                  <span className="font-semibold text-primary">78%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Improvement Rate</span>
                  <span className="font-semibold text-success">+12%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Rank</span>
                  <span className="font-semibold text-accent">#23/500</span>
                </div>
              </div>
            </div>

            {/* Study Streak Widget */}
            <div className="bg-card rounded-xl p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Study Streak</h3>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">7</div>
                <p className="text-text-secondary mb-4">Days in a row</p>
                <div className="flex justify-center space-x-1">
                  {[1, 2, 3, 4, 5, 6, 7]?.map((day) => (
                    <div key={day} className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                      <span className="text-xs text-white font-medium">{day}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-text-secondary mt-2">Keep it up! You're doing great!</p>
              </div>
            </div>

            {/* Quick Stats Widget */}
            <div className="bg-card rounded-xl p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">5</div>
                  <p className="text-xs text-text-secondary">Streams Explored</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">3</div>
                  <p className="text-xs text-text-secondary">Counseling Sessions</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">15</div>
                  <p className="text-xs text-text-secondary">Hours Studied</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-success">8</div>
                  <p className="text-xs text-text-secondary">Badges Earned</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;