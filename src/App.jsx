// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {Layout} from './components/Layout';
import HomePage from './pages/HomePage';
import MaterialsPage from './pages/MaterialsPage';
import MachinesPage from './pages/MachinesPage';
import ProfessionalsPage from './pages/ProfessionalsPage';
import DetailsPage from './pages/DetailsPage';
import {LoginPage }from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
// In index.js or App.js
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- Standalone Login Page --- */}
        <Route path="/login" element={<LoginPage />} />

        {/* --- Routes using the Main Layout (Navbar, Footer, etc.) --- */}
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="materials" element={<MaterialsPage />} />
          <Route path="machines" element={<MachinesPage />} />
          <Route path="professionals" element={<ProfessionalsPage />} />
          <Route path="details/:id" element={<DetailsPage />} />

          {/* Catch-all route inside Layout */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;