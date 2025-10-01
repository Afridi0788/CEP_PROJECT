import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFilterChange, onClearFilters, isOpen, onToggle }) => {
  const interestOptions = [
    { value: 'technology', label: 'Technology & Programming' },
    { value: 'healthcare', label: 'Healthcare & Medicine' },
    { value: 'business', label: 'Business & Management' },
    { value: 'creative', label: 'Creative & Design' },
    { value: 'science', label: 'Science & Research' },
    { value: 'education', label: 'Education & Teaching' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'finance', label: 'Finance & Banking' },
    { value: 'law', label: 'Law & Legal' },
    { value: 'media', label: 'Media & Communication' }
  ];

  const salaryOptions = [
    { value: 'all', label: 'All Salary Ranges' },
    { value: '0-5', label: '₹0-5 LPA' },
    { value: '5-10', label: '₹5-10 LPA' },
    { value: '10-15', label: '₹10-15 LPA' },
    { value: '15+', label: '₹15+ LPA' }
  ];

  const educationOptions = [
    { value: 'all', label: 'All Education Levels' },
    { value: 'diploma', label: 'Diploma (2-3 years)' },
    { value: 'bachelor', label: 'Bachelor\'s Degree (3-4 years)' },
    { value: 'master', label: 'Master\'s Degree (2 years)' },
    { value: 'phd', label: 'PhD & Research (3+ years)' }
  ];

  const demandOptions = [
    { value: 'all', label: 'All Demand Levels' },
    { value: 'high', label: 'High Demand' },
    { value: 'medium', label: 'Medium Demand' },
    { value: 'low', label: 'Low Demand' }
  ];

  const handleInterestChange = (interest, checked) => {
    const newInterests = checked 
      ? [...filters?.interests, interest]
      : filters?.interests?.filter(i => i !== interest);
    onFilterChange({ ...filters, interests: newInterests });
  };

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          fullWidth
          iconName="Filter"
          iconPosition="left"
          onClick={onToggle}
        >
          Filters {filters?.interests?.length > 0 && `(${filters?.interests?.length + (filters?.salary !== 'all' ? 1 : 0) + (filters?.education !== 'all' ? 1 : 0) + (filters?.demand !== 'all' ? 1 : 0)})`}
        </Button>
      </div>
      {/* Filter Panel */}
      <div className={`bg-card border border-border rounded-xl p-6 ${isOpen ? 'block' : 'hidden lg:block'}`}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text-primary flex items-center space-x-2">
            <Icon name="Filter" size={20} />
            <span>Filter Streams</span>
          </h3>
          <Button
            variant="ghost"
            size="sm"
            iconName="RotateCcw"
            onClick={onClearFilters}
            className="text-text-secondary hover:text-primary"
          >
            Clear All
          </Button>
        </div>

        <div className="space-y-6">
          {/* Interest Areas */}
          <div>
            <h4 className="text-sm font-medium text-text-primary mb-3">Interest Areas</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {interestOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={filters?.interests?.includes(option?.value)}
                  onChange={(e) => handleInterestChange(option?.value, e?.target?.checked)}
                  className="text-sm"
                />
              ))}
            </div>
          </div>

          {/* Salary Range */}
          <div>
            <Select
              label="Expected Salary Range"
              options={salaryOptions}
              value={filters?.salary}
              onChange={(value) => onFilterChange({ ...filters, salary: value })}
            />
          </div>

          {/* Education Requirements */}
          <div>
            <Select
              label="Maximum Education Required"
              options={educationOptions}
              value={filters?.education}
              onChange={(value) => onFilterChange({ ...filters, education: value })}
            />
          </div>

          {/* Job Market Demand */}
          <div>
            <Select
              label="Job Market Demand"
              options={demandOptions}
              value={filters?.demand}
              onChange={(value) => onFilterChange({ ...filters, demand: value })}
            />
          </div>

          {/* Quick Filters */}
          <div>
            <h4 className="text-sm font-medium text-text-primary mb-3">Quick Filters</h4>
            <div className="space-y-2">
              <Checkbox
                label="High Growth Potential (15%+ growth)"
                checked={filters?.highGrowth}
                onChange={(e) => onFilterChange({ ...filters, highGrowth: e?.target?.checked })}
              />
              <Checkbox
                label="Remote Work Friendly"
                checked={filters?.remoteWork}
                onChange={(e) => onFilterChange({ ...filters, remoteWork: e?.target?.checked })}
              />
              <Checkbox
                label="Entrepreneurship Opportunities"
                checked={filters?.entrepreneurship}
                onChange={(e) => onFilterChange({ ...filters, entrepreneurship: e?.target?.checked })}
              />
            </div>
          </div>
        </div>

        {/* Apply Filters Button (Mobile) */}
        <div className="lg:hidden mt-6 pt-6 border-t border-border">
          <Button
            variant="default"
            fullWidth
            iconName="Search"
            iconPosition="left"
            onClick={onToggle}
          >
            Apply Filters
          </Button>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;