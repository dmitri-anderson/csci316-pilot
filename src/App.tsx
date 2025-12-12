import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home, Login, Register, Edit, EditArticle, Article, Users } from './pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/edit" element={<Edit />} />
        <Route path="/edit/:uuid" element={<EditArticle />} />
        <Route path="/a/:id" element={<Article />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
