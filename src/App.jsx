import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Dashboard from './Pages/Dashboard/Dashboard.jsx';
import CreateUser from './Pages/CreateUser/CreateUser.jsx';
import EditUser from './Pages/EditUser/EditUser.jsx';


function App() {

  return (
    <BrowserRouter>
       <Routes>
          <Route path='/' element={<Dashboard/>}/>
          <Route path='/create-user' element={<CreateUser/>}/>
          <Route path='/edit-user/:userId' element={<EditUser/>}/>
          <Route path='*' element={<h1>404 Not Found</h1>}/>
       </Routes>  
    </BrowserRouter>
  )
}

export default App
