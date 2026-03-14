import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Leads from './pages/Leads';
import LeadAdd from './pages/LeadAdd';
import Orders from './pages/Orders';
import OrderDetail from './pages/OrderDetail';
import Commission from './pages/Commission';
import Training from './pages/Training';
import CourseDetail from './pages/CourseDetail';
import Data from './pages/Data';
import Profile from './pages/Profile';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/home" replace />} />
            <Route path="home" element={<Home />} />
            <Route path="products" element={<Products />} />
            <Route path="product/:id" element={<ProductDetail />} />
            <Route path="leads" element={<Leads />} />
            <Route path="lead/add" element={<LeadAdd />} />
            <Route path="orders" element={<Orders />} />
            <Route path="order/:id" element={<OrderDetail />} />
            <Route path="commission" element={<Commission />} />
            <Route path="training" element={<Training />} />
            <Route path="course/:id" element={<CourseDetail />} />
            <Route path="data" element={<Data />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
