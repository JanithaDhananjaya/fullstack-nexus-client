import {BrowserRouter as Router, Routes, Route, Navigate, useNavigate} from "react-router-dom";
import {useEffect} from "react";
import Login from "./pages/Login.jsx";
import {useAuth} from "./context/AuthContext.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import {setNavigate} from "./utils/navigation.js";

const ProtectedRoute = ({children}) => {
    const {user, loading} = useAuth();

    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" replace/>;
    return children;
};

const NavigationSetter = () => {
    const navigate = useNavigate();
    useEffect(() => {
        setNavigate(navigate);
    }, [navigate]);
    return null;
};

function App() {
    return (
        <Router>
            <NavigationSetter/>
            <Routes>
                <Route path="/login" element={<Login/>}/>

                <Route path="/"
                       element={
                           <ProtectedRoute>
                               <Dashboard/>
                           </ProtectedRoute>}/>
            </Routes>
        </Router>
    )
}

export default App;
