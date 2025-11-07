
import './App.css';
import { Routes, Route } from "react-router-dom"
import CandidateInfo from './Components/CandidateInfo';
import VideoSubmission from './Components/VideoSubmission';
import Review from './Components/Review';
import { useLocation } from 'react-router-dom';
// import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {
  const location = useLocation();
  return (
    <div className="App">
      {/* <ToastContainer position="top-center" autoClose={2000} /> */}

      <div className="container-fluid mt-4 w-75">
        <div className='container'>
          <Routes>
            <Route exact path="/" element={<CandidateInfo key={location.key}/>} />
            <Route path="/video" element={<VideoSubmission />} />
            <Route path="/review" element={<Review />} />
          </Routes>
        </div>
      </div>



    </div>


  );
}

export default App;
