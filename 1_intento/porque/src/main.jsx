import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PokeAPIExample from './Poke.jsx'
import FollowButton from './Hooks.jsx'
import Counter from './Contador.jsx'
import TaskList from './TakeList.jsx'
import LoginForm from './Form.jsx'
import Contadores from './Contador.jsx'
import Others from './other.jsx'
import Table from './Table.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FollowButton></FollowButton>
    <Contadores></Contadores>
    <Others></Others>
    <App></App>
  </StrictMode>
)
