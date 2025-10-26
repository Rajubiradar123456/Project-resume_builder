import React from 'react';
import { ToastContainer } from 'react-toastify';
import ResumeBuilder from './pages/ResumeBuilder';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div className="App">
      <ResumeBuilder />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default App;