'use client'

import dynamic from "next/dynamic";
const Main = dynamic(
  () => import("@/components/tabs/dashboard/Main"),
  {
    loading: () => <div>Loading All Dashboard..</div>,
    ssr: false, // important if component is heavy or uses browser APIs
  }
);
const page = () => {
      
     
      //  const pages: Record<TabName, JSX.Element>  = {
      //    "dashboard": <Main />,
      //    "all-exams": <All_Exam />,
      //    "price-quizzes":<MainBreakthrough /> ,
      //    "courses": <CreateCoursePage/>,
      //    "courseware": <Courseware/>,
      //    "all-questions": <CreateQuestionPage/>,
      //    "batch-import": <Batch_import/>,
      //    "import-records": <Import_History/>,
      //    "all-students": <All_Student/>,
      //    "signup-forms": <CreateSignUpPage/>,
      //    "student-settings": <StudentSettings/>,
      //    "results-database": <Results/>,
      //    "statistics": <Stat/>,
      //    "certificates": <DisplayCertificate/>,
      //    "surveys": <Survey/>,
      //    "settings": <Settings/>,
        
      //  };
  return (
        // <div className="grid grid-cols-1 md:grid-cols-[72px_1fr] lg:grid-cols-[248px_1fr] min-w-0 min-h-screen relative ">
        //        <Sidebar  />
        //      <div className="lg:p-1  min-w-0">
        //        <div className="lg:rounded-2xl lg:border w-full lg:border-[var(--color-Border-border-primary)]  overflow-hidden  min-w-0">
        //        <Header />
        //      <Desktop_Header />
        //      <ReduxProvider>
        //      <main>
        //        {/* {pages[tab]} */}
        //        </main>
        //        </ReduxProvider>
        //      </div>
        //      </div>
        //    </div>
        <Main />
  )
}

export default page
