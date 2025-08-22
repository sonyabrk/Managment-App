import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Main from './pages/Main';
import UserList from './pages/UserList';
import UserDetails from './pages/UserDetails';
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path = "/" element = {<Main />} />
        <Route path = "/users" element = {<UserList />} />
        <Route path = "/users/:id" element = {<UserDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
