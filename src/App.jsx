import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './site/Layout.jsx'
import Home from './site/pages/Home.jsx'
import About from './site/pages/About.jsx'
import Privacy from './site/pages/Privacy.jsx'
import Contact from './site/pages/Contact.jsx'
import GamePage from './site/pages/GamePage.jsx'
import NotFound from './site/pages/NotFound.jsx'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="contact" element={<Contact />} />
          <Route path="games/:slug" element={<GamePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
