import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout";
import Dashboard from "./Pages/Dashboard";
import Settings from "./Pages/Settings";
import HistoryAnalytics from "./Pages/History&Analytics";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="access" element={<PlaceholderPage title="Access" />} />
          <Route path="analytics" element={<HistoryAnalytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function PlaceholderPage({ title }) {
  return (
    <div className="p-4 sm:p-6 md:p-8">
      <h1 className="font-headline text-xl sm:text-2xl text-on-surface">
        {title}
      </h1>
      <p className="font-body text-on-surface-variant mt-2 text-sm sm:text-base">
        Page coming soon.
      </p>
    </div>
  );
}

export default App;
