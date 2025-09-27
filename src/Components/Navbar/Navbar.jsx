import React from 'react';

const Navbar = () => {
    return (
      <div className='bg-base-100'>
        <div className=' container' >
        <div className="navbar bg-base-100  ">
  
  <div className="w-full flex justify-between items-center">
    <div className="navbar-start ">
    <div className="dropdown">
      <div tabIndex="0" className="btn btn-ghost md:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16"/>
        </svg>
      </div>
      <ul tabIndex="0" className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow">
        <li><a>Home</a></li>
        <li><a>FAQ</a></li>
        <li><a>Change Log</a></li>
        <li><a>Blog</a></li>
        <li><a>Download</a></li>
        <li><a>Contact</a></li>
      </ul>
    </div>
    <a className="font-semibold text-2xl ml-2">CS-Ticket System</a>
  </div>
 <div>
     <a className="btn btn-primary md:hidden color-white bg-gradient-to-r from-[#422AD5] to-[#422AD580]">+ New Ticket</a>
 </div>
  </div>


  <div className="navbar-end hidden md:flex items-center space-x-4 md:w-[1250px]  ">
    <ul className="menu menu-horizontal px-1 space-x-2">
      <li><a>Home</a></li>
      <li><a>FAQ</a></li>
      <li><a>Change Log</a></li>
      <li><a>Blog</a></li>
      <li><a>Download</a></li>
      <li><a>Contact</a></li>
    </ul>
    <a className="btn btn-primary color-white bg-gradient-to-r from-[#422AD5] to-[#422AD580]">+ New Ticket</a>
  </div>
  
</div>
      </div>
      </div>
    );
};

export default Navbar;