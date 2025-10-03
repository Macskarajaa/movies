import { Route, Routes } from 'react-router'
import './App.css'
import { Movies } from './pages/Movies'
import { SearchPages } from './pages/SearchPages'
import { TVseries } from './pages/TVseries'
import { MyLayout } from './components/MyLayout'

function App() {

  return (
    <Routes>
      <Route path='/' element={<MyLayout />}>
        <Route path="/" element={<Movies />} />
        <Route path="tvseries" element={<TVseries />} />
        <Route path="searchpages" element={<SearchPages />} />
      </Route>
    </Routes>
  )
}

export default App
