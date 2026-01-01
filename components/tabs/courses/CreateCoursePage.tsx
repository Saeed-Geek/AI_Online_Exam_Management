import React, { useState } from 'react'
import Main from './Main';
import CoursePage from './CoursePage';
import { useSelector } from 'react-redux';

const CreateCoursePage = () => {
  
 const show =  useSelector((state:any)=>state.course.show);
 console.log(show);
 
  return (
   <main>
      {!show ? ( <Main  /> ) : (<CoursePage  />)}
   </main>
  )
}

export default CreateCoursePage