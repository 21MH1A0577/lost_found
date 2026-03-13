import { Routes,Route } from 'react-router-dom'
import './App.css'
import HomePage from './Components/HomePage'
import FoundPage from './Components/FoundPage'


function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/found" element={<FoundPage />} />
      </Routes>
    </>
  )
}

export default App
