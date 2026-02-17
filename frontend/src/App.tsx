import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

// Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';

// Dashboards
import ProsumerDashboard from './pages/dashboards/ProsumerDashboard';
import ConsumerDashboard from './pages/dashboards/ConsumerDashboard';
import ProducerDashboard from './pages/dashboards/ProducerDashboard';
import GridOperatorDashboard from './pages/dashboards/GridOperatorDashboard';
import RegulatorDashboard from './pages/dashboards/RegulatorDashboard';
import TraderDashboard from './pages/dashboards/TraderDashboard';

function App() {
    const { user } = useAuthStore();

    const getDashboardByRole = () => {
        if (!user) return <Navigate to="/login" />;

        switch (user.role) {
            case 'prosumer':
                return <ProsumerDashboard />;
            case 'consumer':
                return <ConsumerDashboard />;
            case 'producer':
                return <ProducerDashboard />;
            case 'grid_operator':
                return <GridOperatorDashboard />;
            case 'regulator':
                return <RegulatorDashboard />;
            case 'trader':
                return <TraderDashboard />;
            default:
                return <Navigate to="/login" />;
        }
    };

    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={getDashboardByRole()} />
            </Routes>
        </Router>
    );
}

export default App;
