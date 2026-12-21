import './index.css';
import { PortfolioWebsite } from './components/generated/PortfolioWebsite';
import { AIProjectsPage } from './components/ai-projects/AIProjectsPage';
import { BaoProjectPage } from './components/bao/BaoProjectPage';

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  if (path === '/bao' || path.startsWith('/bao/')) return <BaoProjectPage />;
  if (path === '/ai-projects' || path.startsWith('/ai-projects/')) return <AIProjectsPage />;
  return <PortfolioWebsite />;
}
