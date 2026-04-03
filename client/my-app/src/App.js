import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import { ToastContainer, toast } from 'react-toastify';
import Home from './pages/Home';
import CreateStory from './compontents/CreateStory';
import { useContext } from 'react';
import { context } from './pages/Provider';
import SingleStory from './compontents/SingleStory';
import Profile from './pages/Profile';
import CreatePost from './pages/CreatePost';
import Discover from './pages/Discover';
import Connections from './pages/Connections';
import Messages from './pages/Messages';
import Chat from './pages/Chat';
function App() {
  const {showCreate} = useContext(context)
  return (
   <>
   <ToastContainer/>
    <Routes>
      <Route path='/login' element={<><Login/></>} />
      <Route path='/' element={<><Home/></>}/>
      <Route path='/profile/:id' element={<><Profile/></>} />
      <Route path='/create-post' element={<><CreatePost /></>} />
      <Route path='/discover' element={<><Discover/></>} />
      <Route path='/connections' element={<><Connections/></>} />
      <Route path='/messages' element={<><Messages /></>} />
      <Route path='/chat/:id' element={<><Chat/></>} />
 
    </Routes>

   
   </>
  );
}

export default App;
