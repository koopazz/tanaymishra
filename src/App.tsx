import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Articles from './pages/Articles'
import Article from './pages/Article'
import References from './pages/References'
import Contact from './pages/Contact'
import ClaudeCodeForGTMEngineers from './pages/ClaudeCodeForGTMEngineers'
import BuildInPublic from './pages/BuildInPublic'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="articles" element={<Articles />} />
        <Route path="articles/:slug" element={<Article />} />
        <Route path="references" element={<References />} />
        <Route path="contact" element={<Contact />} />
        <Route path="build-in-public" element={<BuildInPublic />} />
        <Route path="claude-code-for-gtm-engineers" element={<ClaudeCodeForGTMEngineers />} />
      </Route>
    </Routes>
  )
}

export default App
