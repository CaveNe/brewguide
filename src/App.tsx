import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { ThemeProvider } from '@/contexts/ThemeContext';
import { AppLayout } from '@/layout/AppLayout';
import { GuidesPage } from '@/pages/GuidesPage';
import { HomePage } from '@/pages/HomePage';
import { KnowledgeHubPage } from '@/pages/KnowledgeHubPage';
import { SettingsPage } from '@/pages/SettingsPage';

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/guides" element={<GuidesPage />} />
            <Route path="/knowledge" element={<KnowledgeHubPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
