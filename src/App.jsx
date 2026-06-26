import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ProductList from './assets/components/ProductList'; // فایلی که همین الان ساختیم
import InputExample from './assets/components/InputExample'; // فایلی که قبلاً داشتی
import UserList from './assets/components/UserList';
 


function App() {
  return (
    <BrowserRouter>
      {/* منوی ناوبری برای جابجایی بین صفحات */}
      <nav className="p-4 bg-gray-100 flex gap-4 justify-center">
        <Link to="/" className="font-bold">لیست محصولات.1</Link>
        <Link to="/input" className="font-bold">2.نمایش متن اینپوت </Link>
        <Link to="/users" className="font-bold">3.لیست کاربران </Link>
      </nav>

      {/* سیستم مسیریابی */}
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/input" element={<InputExample />} />
        <Route path="/users" element={<UserList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
