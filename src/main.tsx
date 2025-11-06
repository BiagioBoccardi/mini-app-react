import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import CalcoloMancia from './components/mancia.tsx'
import PasswordGenerator from './components/password.tsx'
import TimerPomodoro from './components/timerpomodoro.tsx'
import Quiz from './components/Quiz.tsx'
import ShoppingCard from './components/shoppingcard.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CalcoloMancia />
    <PasswordGenerator />
    <TimerPomodoro />
    <Quiz />
    <ShoppingCard/>




  </StrictMode>,
)
