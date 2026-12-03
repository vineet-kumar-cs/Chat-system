import Hero from './component/Hero'
import Login from './component/Login'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
const App = () => {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/hero" element={<Hero />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
