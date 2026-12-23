import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { ProgressProvider } from './lib/progress'
import Home from './pages/Home'
import LandingPage from './pages/LandingPage'
import LessonPage from './pages/LessonPage'
import NotFound from './pages/NotFound'
import StriverPage from './pages/StriverPage'
import DailyBytePage from './pages/DailyBytePage'
import BugHunterPage from './pages/BugHunterPage'
import RacePage from './pages/RacePage'
import ProgressTracker from './pages/ProgressTracker'
import LearningContent from './pages/LearningContent'
import FlashcardsPage from './pages/FlashcardsPage'
import NeetCodePage from './pages/NeetCodePage'
import PatternsPage from './pages/PatternsPage'
import PatternComparisonPage from './pages/PatternComparisonPage'
import PatternDependencyMap from './pages/PatternDependencyMap'
import PatternBoilerplatePage from './pages/PatternBoilerplatePage'
import CodeExecutionTracePage from './pages/CodeExecutionTracePage'

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter basename="/dsa-quest-react/">
        <Routes>
          {/* Public landing page — no sidebar layout */}
          <Route path="/" element={<LandingPage />} />

          {/* App dashboard — wrapped in Layout */}
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="dashboard" element={<Home />} />
            <Route path="lesson/:lessonId" element={<LessonPage />} />
            <Route path="striver" element={<StriverPage />} />
            <Route path="daily-byte" element={<DailyBytePage />} />
            <Route path="bug-hunter" element={<BugHunterPage />} />
            <Route path="race" element={<RacePage />} />
            <Route path="progress" element={<ProgressTracker />} />
            <Route path="learning" element={<LearningContent />} />
            <Route path="flashcards" element={<FlashcardsPage />} />
            <Route path="neetcode" element={<NeetCodePage />} />
            <Route path="patterns" element={<PatternsPage />} />
            <Route path="pattern-comparison" element={<PatternComparisonPage />} />
            <Route path="pattern-dependency-map" element={<PatternDependencyMap />} />
            <Route path="pattern-boilerplate" element={<PatternBoilerplatePage />} />
            <Route path="trace" element={<CodeExecutionTracePage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  )
}
