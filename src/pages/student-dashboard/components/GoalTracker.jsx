import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const GoalTracker = ({ goals, onAddGoal, onUpdateGoal }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    targetDate: '',
    category: 'academic'
  });

  const handleAddGoal = () => {
    if (newGoal?.title?.trim()) {
      onAddGoal({
        ...newGoal,
        id: Date.now(),
        progress: 0,
        createdAt: new Date()?.toISOString()
      });
      setNewGoal({ title: '', description: '', targetDate: '', category: 'academic' });
      setShowAddForm(false);
    }
  };

  const getGoalIcon = (category) => {
    switch (category) {
      case 'academic': return 'BookOpen';
      case 'career': return 'Briefcase';
      case 'skill': return 'Award';
      case 'personal': return 'User';
      default: return 'Target';
    }
  };

  const getGoalColor = (category) => {
    switch (category) {
      case 'academic': return 'bg-primary/10 text-primary border-primary/20';
      case 'career': return 'bg-secondary/10 text-secondary border-secondary/20';
      case 'skill': return 'bg-accent/10 text-accent border-accent/20';
      case 'personal': return 'bg-success/10 text-success border-success/20';
      default: return 'bg-muted text-text-secondary border-border';
    }
  };

  const calculateDaysLeft = (targetDate) => {
    const today = new Date();
    const target = new Date(targetDate);
    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="bg-card rounded-xl p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text-primary flex items-center">
          <Icon name="Target" size={20} className="mr-2 text-primary" />
          Goal Tracker
        </h2>
        <Button 
          variant="default" 
          size="sm" 
          iconName="Plus"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          Add Goal
        </Button>
      </div>
      {showAddForm && (
        <div className="bg-muted rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-text-primary mb-4">Add New Goal</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Goal Title"
              type="text"
              placeholder="Enter your goal"
              value={newGoal?.title}
              onChange={(e) => setNewGoal({ ...newGoal, title: e?.target?.value })}
            />
            <Input
              label="Target Date"
              type="date"
              value={newGoal?.targetDate}
              onChange={(e) => setNewGoal({ ...newGoal, targetDate: e?.target?.value })}
            />
          </div>
          <div className="mt-4">
            <Input
              label="Description"
              type="text"
              placeholder="Describe your goal"
              value={newGoal?.description}
              onChange={(e) => setNewGoal({ ...newGoal, description: e?.target?.value })}
            />
          </div>
          <div className="flex justify-end space-x-2 mt-4">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowAddForm(false)}
            >
              Cancel
            </Button>
            <Button 
              variant="default" 
              size="sm"
              onClick={handleAddGoal}
            >
              Add Goal
            </Button>
          </div>
        </div>
      )}
      <div className="space-y-4">
        {goals?.map((goal, index) => {
          const daysLeft = calculateDaysLeft(goal?.targetDate);
          return (
            <div key={index} className={`border rounded-lg p-4 ${getGoalColor(goal?.category)}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-card rounded-lg flex items-center justify-center">
                    <Icon name={getGoalIcon(goal?.category)} size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{goal?.title}</h3>
                    <p className="text-sm text-text-secondary">{goal?.description}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-xs text-text-secondary">
                        Target: {new Date(goal.targetDate)?.toLocaleDateString('en-IN')}
                      </span>
                      <span className={`text-xs font-medium ${daysLeft < 0 ? 'text-error' : daysLeft < 7 ? 'text-warning' : 'text-success'}`}>
                        {daysLeft < 0 ? `${Math.abs(daysLeft)} days overdue` : `${daysLeft} days left`}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-text-primary">{goal?.progress}%</div>
                  <p className="text-xs text-text-secondary">Complete</p>
                </div>
              </div>
              <div className="mb-3">
                <div className="w-full bg-border rounded-full h-2">
                  <div 
                    className="bg-current h-2 rounded-full transition-all duration-500"
                    style={{ width: `${goal?.progress}%` }}
                  ></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getGoalColor(goal?.category)}`}>
                  {goal?.category?.charAt(0)?.toUpperCase() + goal?.category?.slice(1)}
                </span>
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    iconName="Edit"
                    onClick={() => onUpdateGoal(goal?.id, { progress: Math.min(goal?.progress + 10, 100) })}
                  >
                    Update
                  </Button>
                  {goal?.progress === 100 && (
                    <div className="flex items-center space-x-1 text-success">
                      <Icon name="CheckCircle" size={16} />
                      <span className="text-sm font-medium">Completed!</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {goals?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Target" size={48} className="text-text-secondary mx-auto mb-4" />
          <p className="text-text-secondary mb-4">No goals set yet. Start by adding your first goal!</p>
          <Button 
            variant="default" 
            iconName="Plus"
            onClick={() => setShowAddForm(true)}
          >
            Set Your First Goal
          </Button>
        </div>
      )}
    </div>
  );
};

export default GoalTracker;