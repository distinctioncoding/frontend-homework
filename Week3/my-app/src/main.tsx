import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css';
import BackGround from './Component/BackGround.tsx';
import SignIn from './Component/SignIn.tsx';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <BackGround />
    <SignIn />
  </StrictMode>,
)
