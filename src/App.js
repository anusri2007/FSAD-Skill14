import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
import Profile from "./components/Profile";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
return (

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<Login/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/register" element={<Register/>}/>

<Route path="/home" element={
<ProtectedRoute>
<Home/>
</ProtectedRoute>
}/>

<Route path="/profile" element={
<ProtectedRoute>
<Profile/>
</ProtectedRoute>
}/>

</Routes>

</BrowserRouter>

);
}

export default App;