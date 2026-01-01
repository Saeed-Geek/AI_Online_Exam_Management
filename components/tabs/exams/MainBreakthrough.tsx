import React, { useState } from 'react'
import CreateBreakthroughPage from './CreateBreakthroughPage';
import Price_quiz from './Price_quiz';
import { useSelector } from 'react-redux';

const MainBreakthrough = () => {
  
  const show = useSelector((state:any)=>state.course.show);
  return (
   <main>
      {!show ? ( <Price_quiz  /> ) : (<CreateBreakthroughPage  />)}
   </main>
  )
}

export default MainBreakthrough