import { useState } from 'react'
import General from './components/General.jsx'
import EducationItem from './components/Education.jsx'
import ExperienceItem from './components/Experience.jsx'
import './App.css'

function App() {
  // a list of education/experience items that the user can add on or remove from
  const [educationItems, setEducationItems] = useState([])
  const [experienceItems, setExperienceItems] = useState([])

  // addItem adds an item to be edited on the side panel
  function addItem(itemType) {
    if (itemType === 'education') {
      // 'prev' is the previous state, so a list of items
      setEducationItems(prev => [...prev, { id: crypto.randomUUID() }])
    } else {
      setExperienceItems(prev => [...prev, { id: crypto.randomUUID() }])
    }
  }

  function removeItem(itemType, itemId) {
    if (itemType === 'education') {
      // return the items that do NOT have the removed id
      setEducationItems(prev => prev.filter(item => item.id !== itemId))
    } else {
      setExperienceItems(prev => prev.filter(item => item.id !== itemId))
    }
  }

  return (
    <>
      <h1>Create your Resumé</h1>
      <section className="forms">
        <section className='general'>
          <General />
        </section>
        <section className='education'>
          <h2>Education</h2>
          <button 
            id='add-education'
            onClick={() => addItem('education')}>
            Add
          </button>
          {educationItems.map(item =>
            <EducationItem key={item.id} id={item.id} onRemove={() => removeItem('education', item.id)} />
          )}
        </section>
        <section className='experience'>
          <h2>Experience</h2>
          <button id='add-experience'
            onClick={() => addItem('experience')}>
            Add
          </button>
          {experienceItems.map(item =>
            <ExperienceItem key={item.id} id={item.id} onRemove={() => removeItem('experience', item.id)} />
          )}
        </section>
      </section>
    </>
  )
}

export default App
