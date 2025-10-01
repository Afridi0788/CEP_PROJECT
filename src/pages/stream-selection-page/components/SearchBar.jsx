import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const SearchBar = ({ onSearch, suggestions = [] }) => {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  useEffect(() => {
    if (query?.length > 0) {
      const filtered = suggestions?.filter(suggestion =>
        suggestion?.toLowerCase()?.includes(query?.toLowerCase())
      );
      setFilteredSuggestions(filtered);
      setShowSuggestions(filtered?.length > 0);
    } else {
      setShowSuggestions(false);
    }
  }, [query, suggestions]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        inputRef?.current && 
        !inputRef?.current?.contains(event?.target) &&
        suggestionsRef?.current &&
        !suggestionsRef?.current?.contains(event?.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    setQuery(value);
    onSearch(value);
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    onSearch(suggestion);
    setShowSuggestions(false);
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Enter') {
      e?.preventDefault();
      onSearch(query);
      setShowSuggestions(false);
    }
  };

  const clearSearch = () => {
    setQuery('');
    onSearch('');
    setShowSuggestions(false);
    inputRef?.current?.focus();
  };

  return (
    <div className="relative w-full max-w-2xl">
      <div className="relative" ref={inputRef}>
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary">
          <Icon name="Search" size={20} />
        </div>
        <Input
          type="text"
          placeholder="Search streams, careers, or skills... (e.g., 'Computer Science', 'Doctor', 'Programming')"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="pl-10 pr-10 py-3 text-base border-2 border-border focus:border-primary rounded-xl"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-primary transition-colors"
          >
            <Icon name="X" size={20} />
          </button>
        )}
      </div>
      {/* Search Suggestions */}
      {showSuggestions && (
        <div
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-xl shadow-floating z-50 max-h-64 overflow-y-auto"
        >
          <div className="py-2">
            {filteredSuggestions?.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full text-left px-4 py-2 hover:bg-muted transition-colors flex items-center space-x-3"
              >
                <Icon name="Search" size={16} className="text-text-secondary" />
                <span className="text-text-primary">{suggestion}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Popular Searches */}
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="text-sm text-text-secondary">Popular:</span>
        {['Engineering', 'Medical', 'Commerce', 'Arts', 'Technology', 'Business']?.map((term) => (
          <button
            key={term}
            onClick={() => handleSuggestionClick(term)}
            className="text-sm bg-muted hover:bg-primary/10 text-text-secondary hover:text-primary px-3 py-1 rounded-full transition-colors"
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;