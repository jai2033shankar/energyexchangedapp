import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AppLayout from "@/components/layout/AppLayout";

// Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

// Dashboards (Existing Logic)
import ProsumerDashboard from './pages/dashboards/ProsumerDashboard';
import ConsumerDashboard from './pages/dashboards/ConsumerDashboard';
import ProducerDashboard from './pages/dashboards/ProducerDashboard';
import GridOperatorDashboard from './pages/dashboards/GridOperatorDashboard';
import RegulatorDashboard from './pages/dashboards/RegulatorDashboard';
import TraderDashboard from './pages/dashboards/TraderDashboard';

const queryClient = new QueryClient();

function App() {
    const { user } = useAuthStore();

    // Helper to redirect to correct dashboard based on role
    const RoleBasedRedirect = () => {
        if (!user) return <Navigate to="/login" />;
        switch (user.role) {
            case 'prosumer': return <Navigate to="/prosumer" />;
            case 'consumer': return <Navigate to="/consumer" />;
            case 'producer': return <Navigate to="/producer" />;
            case 'grid_operator': return <Navigate to="/gridoperator" />;
            case 'regulator': return <Navigate to="/regulator" />;
            case 'trader': return <Navigate to="/trader" />;
            default: return <Navigate to="/login" />;
        }
    };

    return (
        <QueryClientProvider client={queryClient}>
            <TooltipProvider>
                <Toaster />
                <Sonner />
                <Router>
                    <AppLayout>
                        <Routes>
                            <Route path="/" element={<LandingPage />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />

                            {/* Redirect /dashboard to specific role route */}
                            <Route path="/dashboard" element={<RoleBasedRedirect />} />

                            {/* Prosumer Routes */}
                            <Route path="/prosumer" element={user && user.role === 'prosumer' ? <ProsumerDashboard /> : <Navigate to="/login" />} />
                            <Route path="/prosumer/*" element={user && user.role === 'prosumer' ? <ProsumerDashboard /> : <Navigate to="/login" />} />

                            {/* Consumer Routes */}
                            <Route path="/consumer" element={user && user.role === 'consumer' ? <ConsumerDashboard /> : <Navigate to="/login" />} />
                            <Route path="/consumer/*" element={user && user.role === 'consumer' ? <ConsumerDashboard /> : <Navigate to="/login" />} />

                            {/* Producer Routes */}
                            <Route path="/producer" element={user && user.role === 'producer' ? <ProducerDashboard /> : <Navigate to="/login" />} />
                            <Route path="/producer/*" element={user && user.role === 'producer' ? <ProducerDashboard /> : <Navigate to="/login" />} />

                            {/* Grid Operator Routes */}
                            <Route path="/gridoperator" element={user && user.role === 'grid_operator' ? <GridOperatorDashboard /> : <Navigate to="/login" />} />
                            <Route path="/gridoperator/*" element={user && user.role === 'grid_operator' ? <GridOperatorDashboard /> : <Navigate to="/login" />} />

                            {/* Regulator Routes */}
                            <Route path="/regulator" element={user && user.role === 'regulator' ? <RegulatorDashboard /> : <Navigate to="/login" />} />
                            <Route path="/regulator/*" element={user && user.role === 'regulator' ? <RegulatorDashboard /> : <Navigate to="/login" />} />

                            {/* Trader Routes */}
                            <Route path="/trader" element={user && user.role === 'trader' ? <TraderDashboard /> : <Navigate to="/login" />} />
                            <Route path="/trader/*" element={user && user.role === 'trader' ? <TraderDashboard /> : <Navigate to="/login" />} />

                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </AppLayout>
                </Router>
            </TooltipProvider>
        </QueryClientProvider>
    );
}

export default App;
