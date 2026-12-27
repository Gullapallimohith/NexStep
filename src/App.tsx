import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import GlobalLayout from './components/layout/GlobalLayout';
import Dashboard from './pages/Dashboard';
import CareerDiscovery from './pages/CareerDiscovery';
import CareerGPS from './pages/CareerGPS';
import Skills from './pages/Skills';
import SkillJourney from './pages/SkillJourney';
import Opportunities from './pages/Opportunities';
import OpportunityDetails from './pages/OpportunityDetails';
import ResumeStudio from './pages/ResumeStudio';
import ResumeEditor from './pages/ResumeEditor';
import InterviewPrep from './pages/InterviewPrep';
import Portfolio from './pages/Portfolio';
import Profile from './pages/Profile';
import Learn from './pages/Learn';
import Practice from './pages/Practice';
import CareerChallenges from './pages/CareerChallenges';
import CampusChallenges from './pages/CampusChallenges';
import { initialStudentData } from './data/mockData';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  // Initialize local storage with mock data if empty
  const [student, setStudent] = useLocalStorage('nextstep_student', initialStudentData);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<GlobalLayout student={student} />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard student={student} />} />
          <Route path="career-discovery" element={<CareerDiscovery student={student} setStudent={setStudent} />} />
          <Route path="career-gps" element={<CareerGPS student={student} />} />
          
          <Route path="career-challenges" element={<CareerChallenges student={student} setStudent={setStudent} />} />
          <Route path="campus-challenges" element={<CampusChallenges student={student} />} />
          {/* Simulator removed: Redirect old URLs to dashboard */}
          <Route path="career-simulator" element={<Navigate to="/dashboard" replace />} />
          <Route path="simulator" element={<Navigate to="/dashboard" replace />} />

          <Route path="skills" element={<Skills student={student} />} />
          <Route path="skills/:skillId" element={<SkillJourney student={student} setStudent={setStudent} />} />
          
          <Route path="learn" element={<Learn />} />
          <Route path="practice" element={<Practice />} />

          <Route path="opportunities" element={<Opportunities student={student} />} />
          <Route path="opportunities/:id" element={<OpportunityDetails student={student} />} />
          
          <Route path="resume" element={<ResumeStudio student={student} />} />
          <Route path="resume/edit" element={<ResumeEditor student={student} setStudent={setStudent} />} />
          
          <Route path="interview" element={<InterviewPrep />} />
          <Route path="portfolio" element={<Portfolio student={student} />} />
          <Route path="profile" element={<Profile student={student} />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
