import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { NanviStoreProvider } from './context/NanviStoreContext';
import { ThemeProvider } from './context/ThemeContext';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { EmployeesRolesPage } from './pages/admin/EmployeesRolesPage';
import { EnquiryCRMPage } from './pages/admin/EnquiryCRMPage';
import { HomepageEditorPage } from './pages/admin/HomepageEditorPage';
import { MediaSettingsLogsPage } from './pages/admin/MediaSettingsLogsPage';
import { ProductManagementPage } from './pages/admin/ProductManagementPage';
import { VideoManagementPage } from './pages/admin/VideoManagementPage';
import { BuyRobotsPage } from './pages/public/BuyRobotsPage';
import { CataloguePage } from './pages/public/CataloguePage';
import { CompanyPoliciesPage } from './pages/public/CompanyPoliciesPage';
import { EnquiryCartAccountPage } from './pages/public/EnquiryCartAccountPage';
import { HomePage } from './pages/public/HomePage';
import { IndustriesPage } from './pages/public/IndustriesPage';
import { ProductDetailPage } from './pages/public/ProductDetailPage';
import { RentRobotsPage } from './pages/public/RentRobotsPage';
import { ResourcesPage } from './pages/public/ResourcesPage';
import { ServicesFinderPage } from './pages/public/ServicesFinderPage';

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
};

export function App() {
  return (
    <ThemeProvider>
      <NanviStoreProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Public Marketplace */}
            <Route path="/" element={<HomePage />} />
            <Route path="/catalogue" element={<CataloguePage />} />
            <Route path="/product" element={<ProductDetailPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/buy" element={<BuyRobotsPage />} />
            <Route path="/rent" element={<RentRobotsPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/services" element={<ServicesFinderPage />} />
            <Route path="/enquiry" element={<EnquiryCartAccountPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/company" element={<CompanyPoliciesPage />} />

            {/* Private HR & Admin Portal */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/videos" element={<VideoManagementPage />} />
            <Route path="/admin/products" element={<ProductManagementPage />} />
            <Route path="/admin/enquiries" element={<EnquiryCRMPage />} />
            <Route path="/admin/employees" element={<EmployeesRolesPage />} />
            <Route path="/admin/homepage" element={<HomepageEditorPage />} />
            <Route path="/admin/settings" element={<MediaSettingsLogsPage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </NanviStoreProvider>
    </ThemeProvider>
  );
}

export default App;
