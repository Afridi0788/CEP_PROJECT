import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import CounselorCard from './components/CounselorCard';
import BookingModal from './components/BookingModal';
import SessionHistory from './components/SessionHistory';
import CounselorProfile from './components/CounselorProfile';
import FilterPanel from './components/FilterPanel';

const GoogleMeetCounselingPage = () => {
  const [activeTab, setActiveTab] = useState('find-counselors');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCounselor, setSelectedCounselor] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('rating');

  const counselors = [
    {
      id: 1,
      name: 'Dr. Priya Sharma',
      title: 'Career Counselor & Psychologist',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
      rating: 4.9,
      reviewCount: 127,
      experience: 8,
      studentsHelped: 500,
      location: 'Mumbai, India',
      specializations: ['Career Guidance', 'Stream Selection', 'Personality Development', 'Study Abroad', 'Skill Assessment'],
      bio: `Dr. Priya Sharma is a renowned career counselor with over 8 years of experience in guiding students through critical educational decisions. She specializes in helping students discover their true potential and align their career choices with their interests and abilities. Her approach combines scientific assessment tools with personalized counseling to ensure each student receives guidance tailored to their unique situation.`,
      sessionFee: 800,
      nextAvailable: 'Tomorrow 10:30 AM',
      isOnline: true,
      isAvailable: true,
      languages: ['English', 'Hindi', 'Marathi']
    },
    {
      id: 2,
      name: 'Mr. Rajesh Kumar',
      title: 'Industry Expert - IT & Software',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      rating: 4.7,
      reviewCount: 89,
      experience: 12,
      studentsHelped: 350,
      location: 'Bangalore, India',
      specializations: ['Technology Careers', 'Software Engineering', 'Entrepreneurship', 'Skill Development'],
      bio: `Rajesh Kumar brings 12 years of industry experience from leading tech companies including Microsoft and Google. He specializes in guiding students interested in technology careers, providing insights into the latest industry trends, skill requirements, and career progression paths in the tech sector.`,
      sessionFee: 1200,
      nextAvailable: 'Oct 2, 3:30 PM',
      isOnline: false,
      isAvailable: true,
      languages: ['English', 'Hindi', 'Telugu']
    },
    {
      id: 3,
      name: 'Dr. Anita Desai',
      title: 'Educational Counselor',
      avatar: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=400&fit=crop&crop=face',
      rating: 4.8,
      reviewCount: 156,
      experience: 15,
      studentsHelped: 800,
      location: 'Delhi, India',
      specializations: ['Academic Planning', 'College Admission', 'Exam Preparation', 'Study Techniques'],
      bio: `Dr. Anita Desai has been guiding students for over 15 years with a focus on academic excellence and college admissions. She has helped hundreds of students gain admission to top universities and develop effective study strategies for competitive exams.`,
      sessionFee: 900,
      nextAvailable: 'Oct 3, 11:00 AM',
      isOnline: true,
      isAvailable: true,
      languages: ['English', 'Hindi', 'Bengali']
    },
    {
      id: 4,
      name: 'Ms. Kavita Patel',
      title: 'Career Development Specialist',
      avatar: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop&crop=face',
      rating: 4.6,
      reviewCount: 73,
      experience: 6,
      studentsHelped: 280,
      location: 'Ahmedabad, India',
      specializations: ['Career Transition', 'Skill Assessment', 'Professional Development', 'Interview Preparation'],
      bio: `Kavita Patel specializes in career development and professional growth. She helps students and young professionals identify their strengths, develop essential skills, and prepare for successful career transitions.`,
      sessionFee: 700,
      nextAvailable: 'Oct 4, 2:00 PM',
      isOnline: true,
      isAvailable: true,
      languages: ['English', 'Hindi', 'Gujarati']
    },
    {
      id: 5,
      name: 'Dr. Suresh Menon',
      title: 'Medical Career Advisor',
      avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
      rating: 4.9,
      reviewCount: 94,
      experience: 10,
      studentsHelped: 420,
      location: 'Chennai, India',
      specializations: ['Medical Careers', 'NEET Preparation', 'Healthcare Fields', 'Research Opportunities'],
      bio: `Dr. Suresh Menon is a medical professional turned career counselor who specializes in guiding students interested in healthcare careers. With his medical background and counseling expertise, he provides comprehensive guidance on medical career paths.`,
      sessionFee: 1000,
      nextAvailable: 'Oct 5, 4:00 PM',
      isOnline: false,
      isAvailable: false,
      languages: ['English', 'Tamil', 'Malayalam']
    },
    {
      id: 6,
      name: 'Ms. Ritu Singh',
      title: 'Creative Arts Counselor',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
      rating: 4.5,
      reviewCount: 61,
      experience: 7,
      studentsHelped: 190,
      location: 'Pune, India',
      specializations: ['Creative Arts', 'Design Careers', 'Media & Entertainment', 'Portfolio Development'],
      bio: `Ritu Singh is a creative professional who helps students explore careers in arts, design, and media. She provides guidance on building portfolios, understanding industry requirements, and developing creative skills.`,
      sessionFee: 650,
      nextAvailable: 'Oct 6, 1:30 PM',
      isOnline: true,
      isAvailable: true,
      languages: ['English', 'Hindi']
    }
  ];

  const [filteredCounselors, setFilteredCounselors] = useState(counselors);

  useEffect(() => {
    let filtered = [...counselors];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered?.filter(counselor =>
        counselor?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        counselor?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        counselor?.specializations?.some(spec => 
          spec?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        )
      );
    }

    // Apply filters
    if (filters?.experience) {
      const [min, max] = filters?.experience?.split('-')?.map(v => v === '+' ? Infinity : parseInt(v));
      filtered = filtered?.filter(counselor => {
        if (max === undefined) return counselor?.experience >= min;
        return counselor?.experience >= min && counselor?.experience <= max;
      });
    }

    if (filters?.priceRange) {
      const [min, max] = filters?.priceRange?.split('-')?.map(v => v === '+' ? Infinity : parseInt(v));
      filtered = filtered?.filter(counselor => {
        if (max === undefined) return counselor?.sessionFee >= min;
        return counselor?.sessionFee >= min && counselor?.sessionFee <= max;
      });
    }

    if (filters?.rating) {
      const minRating = parseFloat(filters?.rating?.replace('+', ''));
      filtered = filtered?.filter(counselor => counselor?.rating >= minRating);
    }

    if (filters?.specializations && filters?.specializations?.length > 0) {
      filtered = filtered?.filter(counselor =>
        filters?.specializations?.some(spec =>
          counselor?.specializations?.some(counselorSpec =>
            counselorSpec?.toLowerCase()?.includes(spec?.replace('-', ' '))
          )
        )
      );
    }

    if (filters?.languages && filters?.languages?.length > 0) {
      filtered = filtered?.filter(counselor =>
        filters?.languages?.some(lang =>
          counselor?.languages?.some(counselorLang =>
            counselorLang?.toLowerCase() === lang?.toLowerCase()
          )
        )
      );
    }

    if (filters?.availableToday) {
      filtered = filtered?.filter(counselor => 
        counselor?.nextAvailable?.includes('Tomorrow') || 
        counselor?.nextAvailable?.includes('Today')
      );
    }

    if (filters?.onlineOnly) {
      filtered = filtered?.filter(counselor => counselor?.isOnline);
    }

    if (filters?.topRated) {
      filtered = filtered?.filter(counselor => counselor?.rating >= 4.7);
    }

    if (filters?.mostExperienced) {
      filtered = filtered?.filter(counselor => counselor?.experience >= 10);
    }

    if (filters?.newCounselors) {
      filtered = filtered?.filter(counselor => counselor?.experience <= 5);
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b?.rating - a?.rating;
        case 'experience':
          return b?.experience - a?.experience;
        case 'price-low':
          return a?.sessionFee - b?.sessionFee;
        case 'price-high':
          return b?.sessionFee - a?.sessionFee;
        case 'students':
          return b?.studentsHelped - a?.studentsHelped;
        default:
          return 0;
      }
    });

    setFilteredCounselors(filtered);
  }, [searchQuery, filters, sortBy]);

  const handleBookSession = (counselor) => {
    setSelectedCounselor(counselor);
    setIsBookingModalOpen(true);
  };

  const handleViewProfile = (counselor) => {
    setSelectedCounselor(counselor);
    setIsProfileModalOpen(true);
  };

  const handleConfirmBooking = (bookingData) => {
    console.log('Booking confirmed:', bookingData);
    // Here you would typically send the booking data to your backend
    alert(`Session booked successfully! Meeting link: ${bookingData?.meetingLink}`);
  };

  const handleClearFilters = () => {
    setFilters({});
  };

  const sortOptions = [
    { value: 'rating', label: 'Highest Rated' },
    { value: 'experience', label: 'Most Experienced' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'students', label: 'Most Students Helped' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
                Professional Career Counseling
              </h1>
              <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
                Connect with expert counselors for personalized guidance on your career journey. 
                Get clarity, build confidence, and make informed decisions about your future.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
                <div className="flex items-center space-x-2 text-text-secondary">
                  <Icon name="Users" size={20} className="text-primary" />
                  <span>2000+ Students Guided</span>
                </div>
                <div className="flex items-center space-x-2 text-text-secondary">
                  <Icon name="Star" size={20} className="text-accent fill-current" />
                  <span>4.8 Average Rating</span>
                </div>
                <div className="flex items-center space-x-2 text-text-secondary">
                  <Icon name="Video" size={20} className="text-success" />
                  <span>Online & Offline Sessions</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Calendar"
                  onClick={() => setActiveTab('find-counselors')}
                  className="pulse-gentle"
                >
                  Find Your Counselor
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="History"
                  onClick={() => setActiveTab('session-history')}
                >
                  View Sessions
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-card border-b border-border sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-8 py-4">
              <button
                onClick={() => setActiveTab('find-counselors')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
                  activeTab === 'find-counselors' ?'bg-primary text-primary-foreground' :'text-text-secondary hover:text-text-primary hover:bg-muted'
                }`}
              >
                <Icon name="Search" size={16} />
                <span>Find Counselors</span>
              </button>
              <button
                onClick={() => setActiveTab('session-history')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
                  activeTab === 'session-history' ?'bg-primary text-primary-foreground' :'text-text-secondary hover:text-text-primary hover:bg-muted'
                }`}
              >
                <Icon name="History" size={16} />
                <span>Session History</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'find-counselors' ? (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filters Sidebar */}
              <div className="lg:col-span-1">
                <FilterPanel
                  filters={filters}
                  onFiltersChange={setFilters}
                  onClearFilters={handleClearFilters}
                />
              </div>

              {/* Counselors List */}
              <div className="lg:col-span-3">
                {/* Search and Sort */}
                <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
                  <div className="flex-1 max-w-md">
                    <Input
                      type="search"
                      placeholder="Search counselors by name, specialization..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e?.target?.value)}
                      className="w-full"
                    />
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-text-secondary">
                      {filteredCounselors?.length} counselors found
                    </span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e?.target?.value)}
                      className="px-3 py-2 border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      {sortOptions?.map(option => (
                        <option key={option?.value} value={option?.value}>
                          {option?.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Counselors Grid */}
                <div className="space-y-6">
                  {filteredCounselors?.length > 0 ? (
                    filteredCounselors?.map((counselor) => (
                      <CounselorCard
                        key={counselor?.id}
                        counselor={counselor}
                        onBookSession={handleBookSession}
                        onViewProfile={handleViewProfile}
                      />
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <Icon name="Search" size={48} className="text-text-secondary mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-text-primary mb-2">
                        No counselors found
                      </h3>
                      <p className="text-text-secondary mb-4">
                        Try adjusting your search criteria or filters
                      </p>
                      <Button
                        variant="outline"
                        onClick={handleClearFilters}
                      >
                        Clear Filters
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <SessionHistory />
          )}
        </div>

        {/* Quick Access Section */}
        <div className="bg-canvas py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Why Choose Our Counseling Service?
              </h2>
              <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                Professional guidance that makes a difference in your career journey
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="UserCheck" size={32} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Expert Counselors</h3>
                <p className="text-text-secondary">
                  Certified professionals with years of experience in career guidance
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Video" size={32} className="text-success" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Online Sessions</h3>
                <p className="text-text-secondary">
                  Convenient Google Meet sessions from the comfort of your home
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="FileText" size={32} className="text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Detailed Reports</h3>
                <p className="text-text-secondary">
                  Comprehensive session notes and actionable career roadmaps
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Users" size={32} className="text-secondary" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Family Support</h3>
                <p className="text-text-secondary">
                  Include parents and guardians in sessions for comprehensive support
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary to-secondary py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Shape Your Future?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Book your first counseling session today and take the first step towards a successful career
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button
                variant="secondary"
                size="lg"
                iconName="Calendar"
                onClick={() => setActiveTab('find-counselors')}
                className="bg-white text-primary hover:bg-white/90"
              >
                Book Free Consultation
              </Button>
              <Link to="/student-dashboard">
                <Button
                  variant="outline"
                  size="lg"
                  iconName="BarChart3"
                  className="border-white text-white hover:bg-white hover:text-primary"
                >
                  View Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Modals */}
      <BookingModal
        counselor={selectedCounselor}
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        onConfirmBooking={handleConfirmBooking}
      />
      <CounselorProfile
        counselor={selectedCounselor}
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onBookSession={handleBookSession}
      />
    </div>
  );
};

export default GoogleMeetCounselingPage;