import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFiltersChange, onClearFilters }) => {
  const specializationOptions = [
    { value: 'career-guidance', label: 'Career Guidance' },
    { value: 'stream-selection', label: 'Stream Selection' },
    { value: 'college-admission', label: 'College Admission' },
    { value: 'skill-development', label: 'Skill Development' },
    { value: 'personality-development', label: 'Personality Development' },
    { value: 'exam-preparation', label: 'Exam Preparation' },
    { value: 'entrepreneurship', label: 'Entrepreneurship' },
    { value: 'study-abroad', label: 'Study Abroad' }
  ];

  const experienceOptions = [
    { value: '1-3', label: '1-3 years' },
    { value: '3-5', label: '3-5 years' },
    { value: '5-10', label: '5-10 years' },
    { value: '10+', label: '10+ years' }
  ];

  const priceRangeOptions = [
    { value: '0-500', label: 'Under ₹500' },
    { value: '500-1000', label: '₹500 - ₹1000' },
    { value: '1000-1500', label: '₹1000 - ₹1500' },
    { value: '1500+', label: 'Above ₹1500' }
  ];

  const ratingOptions = [
    { value: '4+', label: '4+ Stars' },
    { value: '4.5+', label: '4.5+ Stars' },
    { value: '5', label: '5 Stars Only' }
  ];

  const languageOptions = [
    { value: 'english', label: 'English' },
    { value: 'hindi', label: 'Hindi' },
    { value: 'bengali', label: 'Bengali' },
    { value: 'tamil', label: 'Tamil' },
    { value: 'telugu', label: 'Telugu' },
    { value: 'marathi', label: 'Marathi' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const handleSpecializationChange = (specialization, checked) => {
    const currentSpecializations = filters?.specializations || [];
    let newSpecializations;
    
    if (checked) {
      newSpecializations = [...currentSpecializations, specialization];
    } else {
      newSpecializations = currentSpecializations?.filter(s => s !== specialization);
    }
    
    handleFilterChange('specializations', newSpecializations);
  };

  const handleLanguageChange = (language, checked) => {
    const currentLanguages = filters?.languages || [];
    let newLanguages;
    
    if (checked) {
      newLanguages = [...currentLanguages, language];
    } else {
      newLanguages = currentLanguages?.filter(l => l !== language);
    }
    
    handleFilterChange('languages', newLanguages);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters?.experience) count++;
    if (filters?.priceRange) count++;
    if (filters?.rating) count++;
    if (filters?.specializations?.length > 0) count++;
    if (filters?.languages?.length > 0) count++;
    if (filters?.availableToday) count++;
    if (filters?.onlineOnly) count++;
    return count;
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary flex items-center">
          <Icon name="Filter" size={20} className="mr-2" />
          Filters
        </h3>
        {getActiveFiltersCount() > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-text-secondary hover:text-error"
          >
            Clear All ({getActiveFiltersCount()})
          </Button>
        )}
      </div>
      {/* Experience Level */}
      <div>
        <Select
          label="Experience Level"
          options={experienceOptions}
          value={filters?.experience || ''}
          onChange={(value) => handleFilterChange('experience', value)}
          placeholder="Any experience"
        />
      </div>
      {/* Price Range */}
      <div>
        <Select
          label="Price Range"
          options={priceRangeOptions}
          value={filters?.priceRange || ''}
          onChange={(value) => handleFilterChange('priceRange', value)}
          placeholder="Any price"
        />
      </div>
      {/* Rating */}
      <div>
        <Select
          label="Minimum Rating"
          options={ratingOptions}
          value={filters?.rating || ''}
          onChange={(value) => handleFilterChange('rating', value)}
          placeholder="Any rating"
        />
      </div>
      {/* Specializations */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-3">
          Specializations
        </label>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {specializationOptions?.map((option) => (
            <Checkbox
              key={option?.value}
              label={option?.label}
              checked={(filters?.specializations || [])?.includes(option?.value)}
              onChange={(e) => handleSpecializationChange(option?.value, e?.target?.checked)}
              size="sm"
            />
          ))}
        </div>
      </div>
      {/* Languages */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-3">
          Languages
        </label>
        <div className="space-y-2">
          {languageOptions?.map((option) => (
            <Checkbox
              key={option?.value}
              label={option?.label}
              checked={(filters?.languages || [])?.includes(option?.value)}
              onChange={(e) => handleLanguageChange(option?.value, e?.target?.checked)}
              size="sm"
            />
          ))}
        </div>
      </div>
      {/* Availability Options */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-3">
          Availability
        </label>
        <div className="space-y-2">
          <Checkbox
            label="Available Today"
            checked={filters?.availableToday || false}
            onChange={(e) => handleFilterChange('availableToday', e?.target?.checked)}
            size="sm"
          />
          <Checkbox
            label="Online Sessions Only"
            checked={filters?.onlineOnly || false}
            onChange={(e) => handleFilterChange('onlineOnly', e?.target?.checked)}
            size="sm"
          />
        </div>
      </div>
      {/* Quick Filters */}
      <div className="pt-4 border-t border-border">
        <label className="block text-sm font-medium text-text-primary mb-3">
          Quick Filters
        </label>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={filters?.topRated ? "default" : "outline"}
            size="sm"
            onClick={() => handleFilterChange('topRated', !filters?.topRated)}
          >
            Top Rated
          </Button>
          <Button
            variant={filters?.mostExperienced ? "default" : "outline"}
            size="sm"
            onClick={() => handleFilterChange('mostExperienced', !filters?.mostExperienced)}
          >
            Most Experienced
          </Button>
          <Button
            variant={filters?.newCounselors ? "default" : "outline"}
            size="sm"
            onClick={() => handleFilterChange('newCounselors', !filters?.newCounselors)}
          >
            New Counselors
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;