import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import BrandInput from './pages/BrandInput';
import Targeting from './pages/Targeting';
import Outreach from './pages/Outreach';

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/brand" element={<BrandInput />} />
                    <Route path="/targeting" element={<Targeting />} />
                    <Route path="/outreach" element={<Outreach />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;
