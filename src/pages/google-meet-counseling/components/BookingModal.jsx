import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

import Select from '../../../components/ui/Select';

const BookingModal = ({ counselor, isOpen, onClose, onConfirmBooking }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [sessionType, setSessionType] = useState('individual');
  const [concerns, setConcerns] = useState('');
  const [parentInvolvement, setParentInvolvement] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const sessionTypeOptions = [
    { value: 'individual', label: 'Individual Session (45 mins)' },
    { value: 'family', label: 'Family Session (60 mins)' },
    { value: 'group', label: 'Group Session (90 mins)' },
    { value: 'follow-up', label: 'Follow-up Session (30 mins)' }
  ];

  const availableDates = [
    { value: '2025-10-01', label: 'Tomorrow - Oct 1, 2025' },
    { value: '2025-10-02', label: 'Oct 2, 2025' },
    { value: '2025-10-03', label: 'Oct 3, 2025' },
    { value: '2025-10-04', label: 'Oct 4, 2025' },
    { value: '2025-10-07', label: 'Oct 7, 2025' }
  ];

  const availableTimes = [
    { value: '09:00', label: '9:00 AM' },
    { value: '10:30', label: '10:30 AM' },
    { value: '14:00', label: '2:00 PM' },
    { value: '15:30', label: '3:30 PM' },
    { value: '17:00', label: '5:00 PM' }
  ];

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime || !sessionType) {
      return;
    }

    setIsLoading(true);
    
    // Simulate booking process
    setTimeout(() => {
      const bookingData = {
        counselor,
        date: selectedDate,
        time: selectedTime,
        sessionType,
        concerns,
        parentInvolvement,
        bookingId: `BK${Date.now()}`,
        meetingLink: `https://meet.google.com/abc-defg-hij`
      };
      
      onConfirmBooking(bookingData);
      setIsLoading(false);
      onClose();
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text-primary">
              Book Counseling Session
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
          {/* Counselor Info */}
          <div className="flex items-center space-x-4 mb-6 p-4 bg-muted rounded-lg">
            <div className="w-12 h-12 rounded-full overflow-hidden">
              <Image
                src={counselor?.avatar}
                alt={counselor?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">{counselor?.name}</h3>
              <p className="text-sm text-primary">{counselor?.title}</p>
              <p className="text-sm text-text-secondary">₹{counselor?.sessionFee} per session</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Session Type */}
            <Select
              label="Session Type"
              options={sessionTypeOptions}
              value={sessionType}
              onChange={setSessionType}
              required
            />

            {/* Date Selection */}
            <Select
              label="Preferred Date"
              options={availableDates}
              value={selectedDate}
              onChange={setSelectedDate}
              required
            />

            {/* Time Selection */}
            <Select
              label="Preferred Time"
              options={availableTimes}
              value={selectedTime}
              onChange={setSelectedTime}
              required
              disabled={!selectedDate}
            />

            {/* Concerns */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                What would you like to discuss? (Optional)
              </label>
              <textarea
                value={concerns}
                onChange={(e) => setConcerns(e?.target?.value)}
                placeholder="Share your concerns, questions, or goals for this session..."
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                rows={4}
              />
            </div>

            {/* Parent Involvement */}
            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="parentInvolvement"
                checked={parentInvolvement}
                onChange={(e) => setParentInvolvement(e?.target?.checked)}
                className="mt-1 w-4 h-4 text-primary border-border rounded focus:ring-primary"
              />
              <div>
                <label htmlFor="parentInvolvement" className="text-sm font-medium text-text-primary">
                  Include parent/guardian in session
                </label>
                <p className="text-xs text-text-secondary mt-1">
                  Family involvement can provide additional support and perspective
                </p>
              </div>
            </div>

            {/* Session Details */}
            <div className="bg-canvas p-4 rounded-lg">
              <h4 className="font-medium text-text-primary mb-3 flex items-center">
                <Icon name="Info" size={16} className="mr-2" />
                Session Details
              </h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li className="flex items-center">
                  <Icon name="Video" size={14} className="mr-2" />
                  Google Meet video call (link will be provided)
                </li>
                <li className="flex items-center">
                  <Icon name="Clock" size={14} className="mr-2" />
                  Duration: {sessionType === 'individual' ? '45' : sessionType === 'family' ? '60' : sessionType === 'group' ? '90' : '30'} minutes
                </li>
                <li className="flex items-center">
                  <Icon name="FileText" size={14} className="mr-2" />
                  Session notes and action items will be provided
                </li>
                <li className="flex items-center">
                  <Icon name="Calendar" size={14} className="mr-2" />
                  Free rescheduling up to 24 hours before session
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="text-sm text-text-secondary">
              <p>Total Amount: <span className="font-semibold text-text-primary">₹{counselor?.sessionFee}</span></p>
              <p>Payment will be processed after session completion</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={onClose}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                onClick={handleBooking}
                loading={isLoading}
                disabled={!selectedDate || !selectedTime || !sessionType}
                iconName="Calendar"
              >
                {isLoading ? 'Booking...' : 'Confirm Booking'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;