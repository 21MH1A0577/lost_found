import  './Home.css'
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();


  return (
    <>
      <div className="App">
        <div className="app">
          <div className='fl'>
            <h1>Lost & Found App</h1>
            <button type='button'onClick={()=>navigate("/found")}  >Found</button>
            <button type='button'onClick={()=>navigate("/found")}  >Lost</button> 
         </div>
        </div>
      </div>
    </>
  )
}
export default HomePage;