import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Module1 from './pages/modules/Module1'
import Module2 from './pages/modules/Module2'
import Module3 from './pages/modules/Module3'
import Module4 from './pages/modules/Module4'
import Module5 from './pages/modules/Module5'
import Module6 from './pages/modules/Module6'
import Module7 from './pages/modules/Module7'
import Module8 from './pages/modules/Module8'
import Module9 from './pages/modules/Module9'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/module/1" element={<Module1 />} />
        <Route path="/module/2" element={<Module2 />} />
        <Route path="/module/3" element={<Module3 />} />
        <Route path="/module/4" element={<Module4 />} />
        <Route path="/module/5" element={<Module5 />} />
        <Route path="/module/6" element={<Module6 />} />
        <Route path="/module/7" element={<Module7 />} />
        <Route path="/module/8" element={<Module8 />} />
        <Route path="/module/9" element={<Module9 />} />
      </Routes>
    </Layout>
  )
}

export default App
