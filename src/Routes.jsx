import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
// import NotFound from "./pages/NotFound";
import GoogleMeetCounselingPage from './pages/google-meet-counseling';
import StreamSelectionPage from './pages/stream-selection-page';
import StudentDashboard from './pages/student-dashboard';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Homepage />} />
        <Route path="/google-meet-counseling-page" element={<GoogleMeetCounselingPage />} />
        <Route path="/stream-selection-page" element={<StreamSelectionPage />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
