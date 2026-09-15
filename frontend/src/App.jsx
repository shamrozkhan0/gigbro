import FullReport from "./components/reportTemplate/FullReport.jsx"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import ProtectedRoutes from "./Routes/ProtectedRoutes.jsx"
import ReportManager from "./pages/ReportManager.jsx"
import LandingPage from "./pages/LandingPage.jsx"
import Waiting from "./components/Waiting.jsx"
import Dashboard from "./pages/Dashboard.jsx"
import Signup from "./components/Signup.jsx"
import NotFound from "./pages/NotFound.jsx"
import Login from "./components/Login.jsx"
import AuthRoutes from "./Routes/AuthRoutes.jsx"
import "./App.css"
import Loading from "./pages/Loading.jsx"
import EditorRoutes from "./Routes/EditorRoutes.jsx"
import ShortReportEditor from "./components/ShortReportEditor.jsx"
import { gig_data } from "../data2.js"
import { huzaifaData } from "../huzaifa2nd.js"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>         
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/huzaifa/report" element={<FullReport gig_data={gig_data.report}/>} />
          <Route path="/huzaifa/report2" element={<FullReport gig_data={huzaifaData.report}/>} />
          <Route path="*" element={<NotFound/>}/> 


          {/* Have to delete below routes */}
          <Route path="/dashboarddemo" element={<Dashboard/>} /> 
          <Route path="l" element={<Loading/>}/>

          
          
          {/* Authentication Routes contains Login and Signup pages */}
          <Route path="/auth" element={<AuthRoutes/>}>
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
          </Route>

          {/* Private routes only accessable when user is authenticated */}
          <Route element={<ProtectedRoutes/>}>
            <Route path="/dashboard" element={<Dashboard/>} />
            <Route path="/:username/analyze-report/:content_id" element={<Waiting/>}/>
            <Route path="/:username/report/:report_id" element={<ReportManager />}/>

            <Route path="/editor" element={<EditorRoutes/>}>
              <Route path="shortreport" element={<ShortReportEditor/>} />
            </Route>

          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
