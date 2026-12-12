import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { MainLayout } from '@/layouts/MainLayout';

// Each page is split into its own chunk and loaded on demand.
const HomePage = lazy(() => import('@/pages/HomePage'));
const BuyPage = lazy(() => import('@/pages/BuyPage'));
const SellPage = lazy(() => import('@/pages/SellPage'));
const SolarPage = lazy(() => import('@/pages/SolarPage'));
const AgrivoltaicsPage = lazy(() => import('@/pages/AgrivoltaicsPage'));
const BatteryPage = lazy(() => import('@/pages/BatteryPage'));
const CarbonPage = lazy(() => import('@/pages/CarbonPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const TermsPage = lazy(() => import('@/pages/TermsPage'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'));
const ProjectsPage = lazy(() => import('@/pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('@/pages/ProjectDetailPage'));
const CategoryPage = lazy(() => import('@/pages/CategoryPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.buy} element={<BuyPage />} />
          <Route path={ROUTES.sell} element={<SellPage />} />
          <Route path={ROUTES.solar} element={<SolarPage />} />
          <Route path={ROUTES.agrivoltaics} element={<AgrivoltaicsPage />} />
          <Route path={ROUTES.battery} element={<BatteryPage />} />
          <Route path={ROUTES.carbon} element={<CarbonPage />} />
          <Route path={ROUTES.about} element={<AboutPage />} />
          <Route path={ROUTES.contact} element={<ContactPage />} />
          <Route path={ROUTES.terms} element={<TermsPage />} />
          <Route path={ROUTES.privacy} element={<PrivacyPage />} />
          <Route path={ROUTES.projects} element={<ProjectsPage />} />
          <Route path={`${ROUTES.projects}/:slug`} element={<ProjectDetailPage />} />
          <Route path={ROUTES.industrialSolar} element={<CategoryPage key="industrial" category="industrial" />} />
          <Route path={ROUTES.officeSolar} element={<CategoryPage key="office" category="office" />} />
          <Route path={ROUTES.landSolar} element={<CategoryPage key="land" category="land" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
