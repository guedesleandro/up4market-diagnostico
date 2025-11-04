import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DiagnosticProvider } from '@/context/DiagnosticContext';
import Home from '@/pages/Home';
import Quiz from '@/pages/Quiz';
import Results from '@/pages/Results';

function App() {
  return (
    <DiagnosticProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </BrowserRouter>
    </DiagnosticProvider>
  );
}

export default App;
