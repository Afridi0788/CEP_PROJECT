import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CounselorProfile = ({ counselor, isOpen, onClose, onBookSession }) => {
  if (!isOpen || !counselor) return null;

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        color={index < Math.floor(rating) ? "var(--color-accent)" : "var(--color-border)"}
        className={index < Math.floor(rating) ? "fill-current" : ""}
      />
    ));
  };

  const testimonials = [
    {
      id: 1,
      student: "Arjun M.",
      rating: 5,
      comment: "Dr. Sharma helped me choose the right engineering stream. Her guidance was invaluable in making this important decision.",
      date: "2 weeks ago"
    },
    {
      id: 2,
      student: "Priya K.",
      rating: 5,
      comment: "Excellent counselor! She understood my concerns and provided practical solutions. Highly recommended.",
      date: "1 month ago"
    },
    {
      id: 3,
      student: "Rohit S.",
      rating: 4,
      comment: "Very knowledgeable and patient. Helped me overcome my career confusion with clear guidance.",
      date: "2 months ago"
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text-primary">
              Counselor Profile
            </h2>
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary"
            />
          </div>
        </div>

        <div className="p-6">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6 mb-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-full overflow-hidden bg-muted">
                <Image
                  src={counselor?.avatar}
                  alt={counselor?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {counselor?.isOnline && (
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success rounded-full border-4 border-card flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              )}
            </div>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-text-primary mb-2">
                    {counselor?.name}
                  </h1>
                  <p className="text-lg text-primary font-medium mb-2">
                    {counselor?.title}
                  </p>
                  <div className="flex items-center space-x-1 mb-3">
                    {renderStars(counselor?.rating)}
                    <span className="text-sm text-text-secondary ml-2">
                      {counselor?.rating} ({counselor?.reviewCount} reviews)
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary mb-1">
                    ₹{counselor?.sessionFee}
                  </div>
                  <div className="text-sm text-text-secondary">per session</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Icon name="GraduationCap" size={16} />
                  <span>{counselor?.experience} years experience</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Icon name="Users" size={16} />
                  <span>{counselor?.studentsHelped}+ students helped</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Icon name="MapPin" size={16} />
                  <span>{counselor?.location}</span>
                </div>
              </div>

              <Button
                variant="default"
                size="lg"
                iconName="Calendar"
                onClick={() => onBookSession(counselor)}
                className="w-full md:w-auto pulse-gentle"
              >
                Book Session Now
              </Button>
            </div>
          </div>

          {/* About Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-text-primary mb-4">About</h3>
            <p className="text-text-secondary leading-relaxed">
              {counselor?.bio}
            </p>
          </div>

          {/* Specializations */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Specializations</h3>
            <div className="flex flex-wrap gap-2">
              {counselor?.specializations?.map((spec, index) => (
                <span
                  key={index}
                  className="px-3 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          {/* Education & Credentials */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Education & Credentials</h3>
            <div className="space-y-4">
              {counselor?.education?.map((edu, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <Icon name="GraduationCap" size={20} className="text-primary mt-1" />
                  <div>
                    <h4 className="font-medium text-text-primary">{edu?.degree}</h4>
                    <p className="text-sm text-text-secondary">{edu?.institution}</p>
                    <p className="text-xs text-text-secondary">{edu?.year}</p>
                  </div>
                </div>
              )) || (
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Icon name="GraduationCap" size={20} className="text-primary mt-1" />
                    <div>
                      <h4 className="font-medium text-text-primary">Ph.D. in Educational Psychology</h4>
                      <p className="text-sm text-text-secondary">Delhi University</p>
                      <p className="text-xs text-text-secondary">2015</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Icon name="Award" size={20} className="text-primary mt-1" />
                    <div>
                      <h4 className="font-medium text-text-primary">Certified Career Counselor</h4>
                      <p className="text-sm text-text-secondary">National Career Development Association</p>
                      <p className="text-xs text-text-secondary">2016</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Availability */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Availability</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-medium text-text-primary mb-2">Next Available</h4>
                <p className="text-text-secondary">{counselor?.nextAvailable}</p>
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-medium text-text-primary mb-2">Typical Hours</h4>
                <p className="text-text-secondary">Mon-Fri: 9:00 AM - 6:00 PM</p>
                <p className="text-text-secondary">Sat: 10:00 AM - 4:00 PM</p>
              </div>
            </div>
          </div>

          {/* Student Reviews */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Student Reviews</h3>
            <div className="space-y-4">
              {testimonials?.map((testimonial) => (
                <div key={testimonial?.id} className="bg-canvas p-4 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-text-primary">{testimonial?.student}</span>
                      <div className="flex items-center space-x-1">
                        {renderStars(testimonial?.rating)}
                      </div>
                    </div>
                    <span className="text-xs text-text-secondary">{testimonial?.date}</span>
                  </div>
                  <p className="text-text-secondary text-sm">{testimonial?.comment}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Session Types */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Session Types Offered</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-border rounded-lg p-4">
                <h4 className="font-medium text-text-primary mb-2">Individual Session</h4>
                <p className="text-sm text-text-secondary mb-2">One-on-one personalized guidance</p>
                <p className="text-sm font-medium text-primary">45 minutes • ₹{counselor?.sessionFee}</p>
              </div>
              <div className="border border-border rounded-lg p-4">
                <h4 className="font-medium text-text-primary mb-2">Family Session</h4>
                <p className="text-sm text-text-secondary mb-2">Include parents in the discussion</p>
                <p className="text-sm font-medium text-primary">60 minutes • ₹{Math.round(counselor?.sessionFee * 1.3)}</p>
              </div>
              <div className="border border-border rounded-lg p-4">
                <h4 className="font-medium text-text-primary mb-2">Follow-up Session</h4>
                <p className="text-sm text-text-secondary mb-2">Quick check-in and progress review</p>
                <p className="text-sm font-medium text-primary">30 minutes • ₹{Math.round(counselor?.sessionFee * 0.7)}</p>
              </div>
              <div className="border border-border rounded-lg p-4">
                <h4 className="font-medium text-text-primary mb-2">Group Session</h4>
                <p className="text-sm text-text-secondary mb-2">Small group career exploration</p>
                <p className="text-sm font-medium text-primary">90 minutes • ₹{Math.round(counselor?.sessionFee * 0.8)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="text-sm text-text-secondary">
              <p>✓ Free rescheduling up to 24 hours before session</p>
              <p>✓ Session recording available upon request</p>
              <p>✓ Follow-up notes and action items provided</p>
            </div>
            <Button
              variant="default"
              size="lg"
              iconName="Calendar"
              onClick={() => onBookSession(counselor)}
              className="pulse-gentle"
            >
              Book Session
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounselorProfile;