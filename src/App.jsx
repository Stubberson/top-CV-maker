import { useState } from 'react'
import General from './components/General.jsx'
import EducationItem from './components/Education.jsx'
import './App.css'

function App() {
  const [educationItems, setEducationItems] = useState([])

  function addEducationItem() {
    setEducationItems(prev => [...prev, { id: crypto.randomUUID() }])
  }

  return (
    <>
      <h1>Make a CV!</h1>
      <section className='general'>
        <h2>General Information</h2>
        <General />
      </section>

      <section className='education'>
        <h2>Education</h2>
        <button id='add-education'
          onClick={addEducationItem}>
          Add Education
        </button>
        {educationItems.map(item => 
          <EducationItem key={item.id} id={item.id} />)
        }
      </section>
    </>
  )
}

export default App
