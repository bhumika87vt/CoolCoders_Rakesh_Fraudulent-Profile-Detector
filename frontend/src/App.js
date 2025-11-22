import React, { useState } from 'react';
import WelcomePage from './components/WelcomePage';
import AuthPage from './components/AuthPage';
import UsernamePage from './components/UsernamePage';
import ResultPage from './components/ResultPage';
import AnalysisPage from './components/AnalysisPage'; // Keep if you want to use this instead of ResultPage
import { fetchProfileInfo } from './api';

function App() {
  const [page, setPage] = useState('welcome');
  const [loggedInUser, setLoggedInUser] = useState('');
  const [result, setResult] = useState(null);

  // Called after login is successful in AuthPage
  function handleAuth(uname) {
    setLoggedInUser(uname);
    setPage('username');
  }

  // Called after profile check is complete in UsernamePage
  async function handleProfileCheck(uname) {
    const data = await fetchProfileInfo(uname);
    setResult(data);
    setPage('result'); // Or 'analysis' if you want to show AnalysisPage
  }

  // Optional: Add a reset function to take user back to welcome screen
  function resetApp() {
    setPage('welcome');
    setLoggedInUser('');
    setResult(null);
  }

  return (
    <div>
      {page === 'welcome' && <WelcomePage onStart={() => setPage('auth')} />}
      {page === 'auth' && <AuthPage onAuth={handleAuth} />}
      {page === 'username' && <UsernamePage onCheck={handleProfileCheck} />}
      {/* You can swap 'ResultPage' with 'AnalysisPage' if you want more features */}
      {page === 'result' && <ResultPage result={result} />}
      {/* Example for using AnalysisPage instead:
          {page === 'result' && <AnalysisPage result={result} />}
      */}
      {/* Optionally, add a button to reset the app on result/analysis page */}
      {(page === 'result' /* || page === 'analysis' */) &&
        <div style={{textAlign: "center", margin: "1rem"}}>
          <button
            style={{
              padding: "9px 24px",
              background: "linear-gradient(90deg,#6366f1,#06b6d4)",
              color: "white",
              border: "none",
              borderRadius: "18px",
              fontWeight: 600,
              cursor: "pointer",
              marginTop: 8
            }}
            onClick={resetApp}>← Home</button>
        </div>
      }
    </div>
  );
}

export default App;
