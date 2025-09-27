import './App.css'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './Components/Navbar/Navbar.jsx'
import Banner from './Components/Banner/Banner.jsx'
import CustomerCards from './Components/CustomerCards/CustomerCards.jsx'
import Footer from './Components/Footer/Footer.jsx'


import { Suspense, useState } from 'react'
 const fetchData = async () => {
        const res = await fetch('/data.json');
        return res.json();
        
    }
    const ticketsPromise = fetchData();


function App() {
 
 const [inProgressCount, setInProgressCount]= useState(0);
 const [taskStatus, setTaskStatus] = useState([]);
 const [resolvedTasks, setResolvedTasks] = useState([]);
 const[resolvedCount, setResolvedCount]= useState(0);
 const [allTickets, setAllTickets] = useState([]);

 const handleComplete = (indexToRemove) => {
    const completedTask = taskStatus[indexToRemove];
    
    // Remove from taskStatus
    const newTasks = taskStatus.filter((_, index) => index !== indexToRemove);
    setTaskStatus(newTasks);

    // Add to resolved list
    setResolvedTasks(prev => [...prev, completedTask]);

    // Decrement in-progress count
    setInProgressCount(prev => prev - 1);
    // Increament resolve count 
    setResolvedCount(prev => prev + 1);
    // Remove card from tickets 
  setAllTickets(prev => prev.filter(ticket => ticket.title !== completedTask));


   toast.success('Resolved!', { position: 'top-right', autoClose: 2000 });
  };


  return (
    <>
    
     <Navbar className="container"></Navbar>
     <Banner resolvedCount={resolvedCount} inProgressCount={inProgressCount} ></Banner>
     <Suspense fallback={<div className="text-center p-8">Loading tickets...</div>}>
      <CustomerCards   allTickets={allTickets}
  setAllTickets={setAllTickets} onComplete={handleComplete}
  resolvedTasks={resolvedTasks} taskStatus={taskStatus} setTaskStatus={setTaskStatus}   inProgressCount={inProgressCount} setInProgressCount={ setInProgressCount} ticketsPromise={ticketsPromise}></CustomerCards>
       <ToastContainer position="top-right" autoClose={2000} />
      </Suspense>
     <Footer></Footer>
    </>
  )
}

export default App
