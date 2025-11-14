import React, { useEffect, useRef, useState } from 'react';
import Room from '../Layout/DashBoard/Room';
import Room2 from '../Layout/DashBoard/Room2';
import Room3 from '../Layout/DashBoard/Room3';
import ChatBot from './Chatbot';

const Home = () => {
  

  return (
    <div>
      <h1>Home</h1>

      <div><ChatBot></ChatBot></div>
      <div><Room /></div>
      <div><Room2 /></div>
      <div><Room3 /></div>
    </div>
  );
};

export default Home;
