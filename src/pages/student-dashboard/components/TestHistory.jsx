import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TestHistory = ({ testHistory }) => {
  const [filter, setFilter] = useState('all');

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success bg-success/10';
      case 'in-progress': return 'text-warning bg-warning/10';
      case 'scheduled': return 'text-primary bg-primary/10';
      default: return 'text-text-secondary bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle';
      case 'in-progress': return 'Clock';
      case 'scheduled': return 'Calendar';
      default: return 'Circle';
    }
  };

  const filteredTests = filter === 'all' 
    ? testHistory 
    : testHistory?.filter(test => test?.status === filter);

  return (
    <div className="bg-card rounded-xl p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-text-primary flex items-center">
          <Icon name="FileText" size={20} className="mr-2 text-primary" />
          Test History
        </h2>
        <div className="flex space-x-2">
          {['all', 'completed', 'in-progress', 'scheduled']?.map((status) => (
            <Button
              key={status}
              variant={filter === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(status)}
              className="capitalize"
            >
              {status === 'all' ? 'All' : status?.replace('-', ' ')}
            </Button>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        {filteredTests?.map((test, index) => (
          <div key={index} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-smooth">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${test?.category === 'aptitude' ? 'bg-primary/10' : test?.category === 'personality' ? 'bg-secondary/10' : 'bg-accent/10'}`}>
                  <Icon 
                    name={test?.category === 'aptitude' ? 'Brain' : test?.category === 'personality' ? 'User' : 'BookOpen'} 
                    size={20} 
                    className={test?.category === 'aptitude' ? 'text-primary' : test?.category === 'personality' ? 'text-secondary' : 'text-accent'}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">{test?.name}</h3>
                  <p className="text-sm text-text-secondary">{test?.description}</p>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="text-xs text-text-secondary">{test?.date}</span>
                    <span className="text-xs text-text-secondary">{test?.duration}</span>
                    {test?.score && (
                      <span className="text-xs font-medium text-primary">Score: {test?.score}%</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(test?.status)}`}>
                  <Icon name={getStatusIcon(test?.status)} size={12} />
                  <span className="capitalize">{test?.status?.replace('-', ' ')}</span>
                </span>
                {test?.status === 'completed' && (
                  <Button variant="outline" size="sm" iconName="Eye">
                    View Report
                  </Button>
                )}
                {test?.status === 'scheduled' && (
                  <Button variant="default" size="sm" iconName="Play">
                    Start Test
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {filteredTests?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="FileX" size={48} className="text-text-secondary mx-auto mb-4" />
          <p className="text-text-secondary">No tests found for the selected filter.</p>
        </div>
      )}
    </div>
  );
};

export default TestHistory;