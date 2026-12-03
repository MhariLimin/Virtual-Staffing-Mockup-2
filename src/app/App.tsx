import { Route, Routes } from 'react-router-dom';
import { Shell } from '../components/Shell';
import { HomePage } from '../pages/HomePage';
import { AboutPage, AiPage, ContactPage, HowPage, InsightsPage, NotFound, ServicesPage } from '../pages/InnerPages';

export function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/ai-integration" element={<AiPage />} />
        <Route path="/how-it-works" element={<HowPage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Shell>
  );
}
