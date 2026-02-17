import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Search from './pages/Search';
import Scanner from './pages/Scanner';
import ItemDetail from './pages/ItemDetail';
import ShoppingList from './pages/ShoppingList';
import History from './pages/History';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/scan" element={<Scanner />} />
          <Route path="/item/:id" element={<ItemDetail />} />
          <Route path="/list" element={<ShoppingList />} />
          <Route path="/history" element={<History />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
