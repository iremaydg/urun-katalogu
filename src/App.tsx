// App.tsx
import React, { useState } from 'react';
import './App.css';
import NavBar from './components/NavBar';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';

import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("electronics");

  return (
    <Router>
      <div className="App">
        <NavBar 
          selectedCategory={selectedCategory} 
          setSelectedCategory={setSelectedCategory} 
        />
        <Routes>
          <Route path="/" element={<ProductList selectedCategory={selectedCategory} />} />
          <Route path="/urunler/:id" element={<ProductDetail />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
