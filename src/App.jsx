import { useState } from 'react'
import MyCounter from './Components/MyCounter/MyCounter'
import './App.css'
import IncreaseDecreaseCount from './Components/MyCounter/IncreaseDecreaseCount'
import UseEffectForTitle from './Components/MyCounter/UseEffectForTitle'
function App() {


  return (
    <>
      <MyCounter/>
      <IncreaseDecreaseCount/>
      <UseEffectForTitle/>
    </>
  )
}

export default App
