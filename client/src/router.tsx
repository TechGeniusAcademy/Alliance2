import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './components/layout/Layout';

// Pages
import { HomePage } from './pages/Home';
import { AboutPage } from './pages/About';
import { HowItWorksPage } from './pages/HowItWorks';
import { LoginPage } from './pages/Login';
import { RegisterPage } from './pages/Register';
import { CategoriesPage } from './pages/Categories';
import { CategoryDetailPage } from './pages/CategoryDetail';
import { MastersPage } from './pages/Masters';
import { MasterProfilePage } from './pages/MasterProfile';
import { ProjectsPage } from './pages/Projects';
import { ProjectDetailPage } from './pages/ProjectDetail';
import { OrdersPage } from './pages/Orders';
import { OrderDetailPage } from './pages/OrderDetail';
import { PricingPage } from './pages/Pricing';
import { BlogPage } from './pages/Blog';
import { BlogArticlePage } from './pages/BlogArticle';
import { ContactPage } from './pages/Contact';
import { FAQPage } from './pages/FAQ';
import { TermsPage } from './pages/Terms';
import { PrivacyPage } from './pages/Privacy';
import { NotFoundPage } from './pages/NotFound';

// Dashboard Pages
import { DashboardLayout } from './pages/Dashboard';
import { DashboardOverviewPage } from './pages/Dashboard/Overview';
import { DashboardProfilePage } from './pages/Dashboard/Profile';
import { DashboardPortfolioPage } from './pages/Dashboard/Portfolio';
import { DashboardOrdersPage } from './pages/Dashboard/Orders';
import { DashboardMessagesPage } from './pages/Dashboard/Messages';
import { DashboardReviewsPage } from './pages/Dashboard/Reviews';
import { DashboardStatisticsPage } from './pages/Dashboard/Statistics';
import { DashboardFinancesPage } from './pages/Dashboard/Finances';
import { DashboardSettingsPage } from './pages/Dashboard/Settings';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'how-it-works', element: <HowItWorksPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'categories', element: <CategoriesPage /> },
      { path: 'categories/:slug', element: <CategoryDetailPage /> },
      { path: 'masters', element: <MastersPage /> },
      { path: 'masters/:id', element: <MasterProfilePage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'projects/:id', element: <ProjectDetailPage /> },
      { path: 'orders', element: <OrdersPage /> },
      { path: 'orders/:id', element: <OrderDetailPage /> },
      { path: 'pricing', element: <PricingPage /> },
      { path: 'blog', element: <BlogPage /> },
      { path: 'blog/:slug', element: <BlogArticlePage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'faq', element: <FAQPage /> },
      { path: 'terms', element: <TermsPage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardOverviewPage /> },
      { path: 'profile', element: <DashboardProfilePage /> },
      { path: 'portfolio', element: <DashboardPortfolioPage /> },
      { path: 'orders', element: <DashboardOrdersPage /> },
      { path: 'messages', element: <DashboardMessagesPage /> },
      { path: 'reviews', element: <DashboardReviewsPage /> },
      { path: 'statistics', element: <DashboardStatisticsPage /> },
      { path: 'finances', element: <DashboardFinancesPage /> },
      { path: 'settings', element: <DashboardSettingsPage /> },
    ],
  },
]);
