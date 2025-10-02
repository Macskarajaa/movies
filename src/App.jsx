
import { Route, Routes } from 'react-router'
import './App.css'
import { Movies } from './pages/Movies'
import { SearchPages } from './pages/SearchPages'
import { TVseries } from './pages/TVseries'
import { MyBottomNav } from './components/MyBottomNav'

function App() {

  return (
   <>
      <Routes >
        <Route path='/' element={<MyBottomNav />}>
          <Route path="movies" element={<Movies />} />
          <Route path="searchpages" element={<SearchPages />} />
          <Route path="tvseries" element={<TVseries />} />                
      </Route>
      </Routes>
    </>
  )
}

export default App
