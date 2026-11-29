import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServicesIndexPage } from './pages/ServicesIndexPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProjectsIndexPage } from './pages/ProjectsIndexPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AreasIndexPage } from './pages/AreasIndexPage';
import { AreaDetailPage } from './pages/AreaDetailPage';
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';
import { SchedulePage } from './pages/SchedulePage';
import { EmergencyPage } from './pages/EmergencyPage';
import { CouponsPage } from './pages/CouponsPage';
import { HarborClubPage } from './pages/HarborClubPage';
import { FinancingPage } from './pages/FinancingPage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { LearnArticlePage } from './pages/LearnArticlePage';
import { FAQPage } from './pages/FAQPage';
import { PrivacyPage, TermsPage } from './pages/LegalPages';
import { ThankYouPage } from './pages/ThankYouPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesIndexPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/emergency-service" element={<EmergencyPage />} />
          <Route path="/coupons" element={<CouponsPage />} />
          <Route path="/harbor-club" element={<HarborClubPage />} />
          <Route path="/financing" element={<FinancingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/projects" element={<ProjectsIndexPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/areas" element={<AreasIndexPage />} />
          <Route path="/areas/:town" element={<AreaDetailPage />} />
          <Route path="/blog" element={<BlogIndexPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/learn/:slug" element={<LearnArticlePage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
