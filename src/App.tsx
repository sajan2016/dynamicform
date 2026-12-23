import { Provider } from 'jotai';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomePage } from './components/landing/HomePage';
import { IssuesPage } from './components/landing/IssuesPage';
import { LandingPage } from './components/landing/LandingPage';
import { ViewIssuePage } from './components/landing/ViewIssuePage';
import { AppShell } from './components/layout/AppShell';
import { NotFoundPage } from './components/status/NotFoundPage';
import { OfflinePage } from './components/status/OfflinePage';
import { paths } from './routing/paths';
import { AppThemeProvider } from './theme/AppThemeProvider';

function App() {
  return (
    <Provider>
      <AppThemeProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
          <Routes>
            <Route element={<AppShell />}>
              <Route path={paths.home} element={<HomePage />} />
              <Route path={paths.issues} element={<IssuesPage />} />
              <Route path={paths.createIssue} element={<LandingPage />} />
              <Route path="/issues/:issueId" element={<ViewIssuePage />} />
              <Route path={paths.offline} element={<OfflinePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppThemeProvider>
    </Provider>
  );
}

export default App;
