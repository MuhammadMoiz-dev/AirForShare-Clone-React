
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import NavBar from './Components/NavBar';
import Footer from './Components/Footer';
import Text from './Components/Text';
import File from './Components/File';





const App = () => {

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased flex flex-col">
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<><NavBar /><Text /><Footer /></>} />
          <Route path='/file' element={<><NavBar /><File /><Footer /></>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;

