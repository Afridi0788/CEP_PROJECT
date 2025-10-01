import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ComparisonPanel = ({ comparedStreams, onRemoveStream, onClearAll, onViewComparison }) => {
  if (comparedStreams?.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg z-40">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Icon name="GitCompare" size={20} className="text-primary" />
              <span className="font-medium text-text-primary">
                Compare Streams ({comparedStreams?.length}/3)
              </span>
            </div>
            
            {/* Stream Pills */}
            <div className="flex items-center space-x-2 overflow-x-auto">
              {comparedStreams?.map((stream) => (
                <div
                  key={stream?.id}
                  className="flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm whitespace-nowrap"
                >
                  <span>{stream?.name}</span>
                  <button
                    onClick={() => onRemoveStream(stream?.id)}
                    className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                  >
                    <Icon name="X" size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="Trash2"
              onClick={onClearAll}
              className="text-text-secondary hover:text-error"
            >
              Clear All
            </Button>
            <Button
              variant="default"
              size="sm"
              iconName="BarChart3"
              iconPosition="left"
              onClick={onViewComparison}
              disabled={comparedStreams?.length < 2}
            >
              Compare Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonPanel;