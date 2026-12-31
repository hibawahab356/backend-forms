
import { Routes, Route } from 'react-router-dom';
import Signup from './Signup.jsx';
import Login from './Login';

function AppRoutes() {
    return (
        <Routes>
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
        </Routes>
    );
}

export default AppRoutes;
