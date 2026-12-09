import './index.css';
import { PortfolioWebsite } from './components/generated/PortfolioWebsite';
import { AIProjectsPage } from './components/ai-projects/AIProjectsPage';

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  if (path.startsWith('/ai-projects')) return <AIProjectsPage />;
  return <PortfolioWebsite />;
}
