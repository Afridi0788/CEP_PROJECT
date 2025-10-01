import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import StreamCard from './components/StreamCard';
import FilterPanel from './components/FilterPanel';
import ComparisonPanel from './components/ComparisonPanel';
import SearchBar from './components/SearchBar';
import StreamComparison from './components/StreamComparison';
import CareerPathwayMap from './components/CareerPathwayMap';

const StreamSelectionPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    interests: [],
    salary: 'all',
    education: 'all',
    demand: 'all',
    highGrowth: false,
    remoteWork: false,
    entrepreneurship: false
  });
  const [comparedStreams, setComparedStreams] = useState([]);
  const [showComparison, setShowComparison] = useState(false);
  const [showPathway, setShowPathway] = useState(false);
  const [selectedStream, setSelectedStream] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('popularity');

  // Mock data for streams
  const streamsData = [
    {
      id: 1,
      name: "Computer Science & Engineering",
      category: "Technology",
      icon: "Code",
      color: "bg-blue-600",
      description: "Design and develop software systems, applications, and computer technologies that power our digital world.",
      avgSalary: "8-25",
      jobDemand: "High",
      growthRate: 22,
      educationDuration: "4 years",
      difficultyLevel: "High",
      keySkills: ["Programming", "Data Structures", "Algorithms", "System Design", "Database Management", "Web Development"],
      careerRoles: [
        { title: "Software Engineer", salary: "6-15" },
        { title: "Data Scientist", salary: "8-20" },
        { title: "Product Manager", salary: "12-25" },
        { title: "DevOps Engineer", salary: "8-18" },
        { title: "AI/ML Engineer", salary: "10-22" }
      ],
      educationPath: [
        { level: "Bachelor\'s in Computer Science", duration: "4 years" },
        { level: "Master\'s in Specialization", duration: "2 years" },
        { level: "Industry Certifications", duration: "Ongoing" }
      ],
      foundationRequirements: [
        "Strong mathematics and logical reasoning",
        "Basic programming knowledge",
        "Problem-solving aptitude"
      ],
      interests: ['technology'],
      remoteWork: true,
      entrepreneurship: true
    },
    {
      id: 2,
      name: "Medicine (MBBS)",
      category: "Healthcare",
      icon: "Stethoscope",
      color: "bg-red-600",
      description: "Diagnose, treat, and prevent diseases while caring for patients' physical and mental health.",
      avgSalary: "10-50",
      jobDemand: "High",
      growthRate: 15,
      educationDuration: "5.5 years",
      difficultyLevel: "Very High",
      keySkills: ["Medical Knowledge", "Patient Care", "Diagnosis", "Surgery", "Communication", "Empathy"],
      careerRoles: [
        { title: "General Physician", salary: "8-15" },
        { title: "Specialist Doctor", salary: "15-30" },
        { title: "Surgeon", salary: "20-50" },
        { title: "Medical Researcher", salary: "12-25" },
        { title: "Hospital Administrator", salary: "10-20" }
      ],
      educationPath: [
        { level: "MBBS Degree", duration: "5.5 years" },
        { level: "Internship", duration: "1 year" },
        { level: "Specialization (MD/MS)", duration: "3 years" }
      ],
      foundationRequirements: [
        "Strong biology and chemistry foundation",
        "NEET qualification",
        "Dedication to patient care"
      ],
      interests: ['healthcare'],
      remoteWork: false,
      entrepreneurship: true
    },
    {
      id: 3,
      name: "Business Administration",
      category: "Management",
      icon: "Briefcase",
      color: "bg-green-600",
      description: "Lead organizations, manage teams, and drive business growth through strategic planning and execution.",
      avgSalary: "5-20",
      jobDemand: "High",
      growthRate: 18,
      educationDuration: "3 years",
      difficultyLevel: "Medium",
      keySkills: ["Leadership", "Strategic Planning", "Financial Analysis", "Marketing", "Operations", "Communication"],
      careerRoles: [
        { title: "Business Analyst", salary: "5-12" },
        { title: "Marketing Manager", salary: "8-18" },
        { title: "Operations Manager", salary: "10-20" },
        { title: "Consultant", salary: "8-25" },
        { title: "Entrepreneur", salary: "Variable" }
      ],
      educationPath: [
        { level: "Bachelor\'s in Business", duration: "3 years" },
        { level: "MBA", duration: "2 years" },
        { level: "Professional Certifications", duration: "Ongoing" }
      ],
      foundationRequirements: [
        "Strong analytical and communication skills",
        "Interest in business and economics",
        "Leadership potential"
      ],
      interests: ['business'],
      remoteWork: true,
      entrepreneurship: true
    },
    {
      id: 4,
      name: "Mechanical Engineering",
      category: "Engineering",
      icon: "Settings",
      color: "bg-orange-600",
      description: "Design, develop, and manufacture mechanical systems, machines, and devices that improve our world.",
      avgSalary: "6-18",
      jobDemand: "Medium",
      growthRate: 12,
      educationDuration: "4 years",
      difficultyLevel: "High",
      keySkills: ["CAD Design", "Thermodynamics", "Materials Science", "Manufacturing", "Project Management", "Problem Solving"],
      careerRoles: [
        { title: "Design Engineer", salary: "5-12" },
        { title: "Manufacturing Engineer", salary: "6-14" },
        { title: "Project Manager", salary: "8-18" },
        { title: "R&D Engineer", salary: "7-15" },
        { title: "Consultant", salary: "10-20" }
      ],
      educationPath: [
        { level: "Bachelor\'s in Mechanical Engineering", duration: "4 years" },
        { level: "Master\'s in Specialization", duration: "2 years" },
        { level: "Professional Certifications", duration: "Ongoing" }
      ],
      foundationRequirements: [
        "Strong physics and mathematics",
        "Spatial visualization skills",
        "Interest in how things work"
      ],
      interests: ['engineering'],
      remoteWork: false,
      entrepreneurship: true
    },
    {
      id: 5,
      name: "Graphic Design",
      category: "Creative Arts",
      icon: "Palette",
      color: "bg-purple-600",
      description: "Create visual content that communicates messages, tells stories, and engages audiences across various media.",
      avgSalary: "3-12",
      jobDemand: "Medium",
      growthRate: 16,
      educationDuration: "3 years",
      difficultyLevel: "Medium",
      keySkills: ["Adobe Creative Suite", "Typography", "Color Theory", "Branding", "UI/UX Design", "Creativity"],
      careerRoles: [
        { title: "Graphic Designer", salary: "3-8" },
        { title: "UI/UX Designer", salary: "5-12" },
        { title: "Brand Designer", salary: "6-15" },
        { title: "Art Director", salary: "8-18" },
        { title: "Freelance Designer", salary: "Variable" }
      ],
      educationPath: [
        { level: "Bachelor\'s in Design", duration: "3-4 years" },
        { level: "Specialized Courses", duration: "6 months - 1 year" },
        { level: "Portfolio Development", duration: "Ongoing" }
      ],
      foundationRequirements: [
        "Creative aptitude and artistic skills",
        "Visual communication understanding",
        "Technology proficiency"
      ],
      interests: ['creative'],
      remoteWork: true,
      entrepreneurship: true
    },
    {
      id: 6,
      name: "Data Science",
      category: "Technology",
      icon: "BarChart3",
      color: "bg-indigo-600",
      description: "Extract insights from data to solve complex problems and drive decision-making in various industries.",
      avgSalary: "8-25",
      jobDemand: "High",
      growthRate: 28,
      educationDuration: "3-4 years",
      difficultyLevel: "High",
      keySkills: ["Python/R", "Statistics", "Machine Learning", "Data Visualization", "SQL", "Business Intelligence"],
      careerRoles: [
        { title: "Data Analyst", salary: "5-10" },
        { title: "Data Scientist", salary: "8-20" },
        { title: "ML Engineer", salary: "10-22" },
        { title: "Data Engineer", salary: "8-18" },
        { title: "Research Scientist", salary: "12-25" }
      ],
      educationPath: [
        { level: "Bachelor\'s in relevant field", duration: "3-4 years" },
        { level: "Data Science Specialization", duration: "1-2 years" },
        { level: "Industry Certifications", duration: "Ongoing" }
      ],
      foundationRequirements: [
        "Strong mathematics and statistics",
        "Programming aptitude",
        "Analytical thinking"
      ],
      interests: ['technology', 'science'],
      remoteWork: true,
      entrepreneurship: true
    }
  ];

  // Search suggestions
  const searchSuggestions = [
    "Computer Science", "Engineering", "Medicine", "Business", "Data Science",
    "Graphic Design", "Software Developer", "Doctor", "Manager", "Designer",
    "Programming", "Healthcare", "Technology", "Creative", "Analytics"
  ];

  // Filter streams based on search and filters
  const filteredStreams = streamsData?.filter(stream => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery?.toLowerCase();
      const matchesSearch = 
        stream?.name?.toLowerCase()?.includes(query) ||
        stream?.category?.toLowerCase()?.includes(query) ||
        stream?.description?.toLowerCase()?.includes(query) ||
        stream?.keySkills?.some(skill => skill?.toLowerCase()?.includes(query)) ||
        stream?.careerRoles?.some(role => role?.title?.toLowerCase()?.includes(query));
      
      if (!matchesSearch) return false;
    }

    // Interest filter
    if (filters?.interests?.length > 0) {
      const hasMatchingInterest = filters?.interests?.some(interest => 
        stream?.interests?.includes(interest)
      );
      if (!hasMatchingInterest) return false;
    }

    // Salary filter
    if (filters?.salary !== 'all') {
      const [min, max] = filters?.salary?.split('-')?.map(s => s?.replace('+', ''));
      const streamSalaryRange = stream?.avgSalary?.split('-');
      const streamMin = parseInt(streamSalaryRange?.[0]);
      const streamMax = parseInt(streamSalaryRange?.[1] || streamSalaryRange?.[0]);
      
      if (filters?.salary === '15+') {
        if (streamMax < 15) return false;
      } else {
        const filterMin = parseInt(min);
        const filterMax = parseInt(max);
        if (streamMax < filterMin || streamMin > filterMax) return false;
      }
    }

    // Education filter
    if (filters?.education !== 'all') {
      // This would need more complex logic based on education requirements
      // For now, simplified implementation
    }

    // Demand filter
    if (filters?.demand !== 'all') {
      if (filters?.demand === 'high' && stream?.jobDemand !== 'High') return false;
      if (filters?.demand === 'medium' && stream?.jobDemand !== 'Medium') return false;
      if (filters?.demand === 'low' && stream?.jobDemand !== 'Low') return false;
    }

    // Quick filters
    if (filters?.highGrowth && stream?.growthRate < 15) return false;
    if (filters?.remoteWork && !stream?.remoteWork) return false;
    if (filters?.entrepreneurship && !stream?.entrepreneurship) return false;

    return true;
  });

  // Sort streams
  const sortedStreams = [...filteredStreams]?.sort((a, b) => {
    switch (sortBy) {
      case 'salary':
        const aSalary = parseInt(a?.avgSalary?.split('-')?.[1] || a?.avgSalary?.split('-')?.[0]);
        const bSalary = parseInt(b?.avgSalary?.split('-')?.[1] || b?.avgSalary?.split('-')?.[0]);
        return bSalary - aSalary;
      case 'growth':
        return b?.growthRate - a?.growthRate;
      case 'demand':
        const demandOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
        return demandOrder?.[b?.jobDemand] - demandOrder?.[a?.jobDemand];
      case 'alphabetical':
        return a?.name?.localeCompare(b?.name);
      default:
        return 0; // popularity - keep original order
    }
  });

  const handleCompareStream = (stream) => {
    if (comparedStreams?.find(s => s?.id === stream?.id)) {
      setComparedStreams(comparedStreams?.filter(s => s?.id !== stream?.id));
    } else if (comparedStreams?.length < 3) {
      setComparedStreams([...comparedStreams, stream]);
    }
  };

  const handleRemoveFromComparison = (streamId) => {
    setComparedStreams(comparedStreams?.filter(s => s?.id !== streamId));
  };

  const handleClearComparison = () => {
    setComparedStreams([]);
  };

  const handleViewComparison = () => {
    setShowComparison(true);
  };

  const handleViewDetails = (stream) => {
    setSelectedStream(stream);
    setShowPathway(true);
  };

  const handleClearFilters = () => {
    setFilters({
      interests: [],
      salary: 'all',
      education: 'all',
      demand: 'all',
      highGrowth: false,
      remoteWork: false,
      entrepreneurship: false
    });
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                Discover Your Perfect Career Stream
              </h1>
              <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-8">
                Explore comprehensive career paths with detailed insights, salary information, and growth projections. 
                Find the stream that aligns with your interests and ambitions.
              </p>
              
              {/* Search Bar */}
              <SearchBar 
                onSearch={setSearchQuery}
                suggestions={searchSuggestions}
              />
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="bg-card rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary mb-1">{streamsData?.length}+</div>
                <div className="text-sm text-text-secondary">Career Streams</div>
              </div>
              <div className="bg-card rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-secondary mb-1">500+</div>
                <div className="text-sm text-text-secondary">Career Roles</div>
              </div>
              <div className="bg-card rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-accent mb-1">95%</div>
                <div className="text-sm text-text-secondary">Success Rate</div>
              </div>
              <div className="bg-card rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-emerald-600 mb-1">24/7</div>
                <div className="text-sm text-text-secondary">Support</div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Filter Sidebar */}
              <div className="lg:w-80 flex-shrink-0">
                <FilterPanel
                  filters={filters}
                  onFilterChange={setFilters}
                  onClearFilters={handleClearFilters}
                  isOpen={isFilterOpen}
                  onToggle={() => setIsFilterOpen(!isFilterOpen)}
                />
              </div>

              {/* Results Section */}
              <div className="flex-1">
                {/* Results Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-text-primary mb-1">
                      {sortedStreams?.length} Career Streams Found
                    </h2>
                    <p className="text-text-secondary">
                      {searchQuery && `Results for "${searchQuery}"`}
                      {filters?.interests?.length > 0 && ` • ${filters?.interests?.length} interest filter(s) applied`}
                    </p>
                  </div>
                  
                  {/* Sort Options */}
                  <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                    <span className="text-sm text-text-secondary">Sort by:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e?.target?.value)}
                      className="text-sm border border-border rounded-lg px-3 py-1 bg-card text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="popularity">Popularity</option>
                      <option value="salary">Highest Salary</option>
                      <option value="growth">Growth Rate</option>
                      <option value="demand">Job Demand</option>
                      <option value="alphabetical">A-Z</option>
                    </select>
                  </div>
                </div>

                {/* Results Grid */}
                {sortedStreams?.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {sortedStreams?.map((stream) => (
                      <StreamCard
                        key={stream?.id}
                        stream={stream}
                        onCompare={handleCompareStream}
                        isComparing={comparedStreams?.some(s => s?.id === stream?.id)}
                        onViewDetails={handleViewDetails}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Icon name="Search" size={48} className="text-text-secondary mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-text-primary mb-2">No streams found</h3>
                    <p className="text-text-secondary mb-4">
                      Try adjusting your search criteria or filters to find more results.
                    </p>
                    <Button
                      variant="outline"
                      iconName="RotateCcw"
                      iconPosition="left"
                      onClick={handleClearFilters}
                    >
                      Clear All Filters
                    </Button>
                  </div>
                )}

                {/* Load More Button (if needed) */}
                {sortedStreams?.length > 0 && (
                  <div className="text-center mt-8">
                    <Button
                      variant="outline"
                      iconName="Plus"
                      iconPosition="left"
                    >
                      Load More Streams
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary to-secondary py-16 mt-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Still Confused About Your Career Path?
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Get personalized guidance from our expert career counselors. 
              Book a free consultation session today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/google-meet-counseling-page">
                <Button
                  variant="secondary"
                  size="lg"
                  iconName="Calendar"
                  iconPosition="left"
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Schedule Free Counseling
                </Button>
              </Link>
              <Link to="/student-dashboard">
                <Button
                  variant="outline"
                  size="lg"
                  iconName="BarChart3"
                  iconPosition="left"
                  className="border-white text-white hover:bg-white hover:text-primary"
                >
                  Take Assessment Test
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      {/* Comparison Panel */}
      <ComparisonPanel
        comparedStreams={comparedStreams}
        onRemoveStream={handleRemoveFromComparison}
        onClearAll={handleClearComparison}
        onViewComparison={handleViewComparison}
      />
      {/* Modals */}
      {showComparison && (
        <StreamComparison
          streams={comparedStreams}
          onClose={() => setShowComparison(false)}
        />
      )}
      {showPathway && selectedStream && (
        <CareerPathwayMap
          stream={selectedStream}
          onClose={() => setShowPathway(false)}
        />
      )}
    </div>
  );
};

export default StreamSelectionPage;