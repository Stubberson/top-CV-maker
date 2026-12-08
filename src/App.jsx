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

      <div id="resume-wrapper">
        <div id='general-wrapper' className="section-wrapper">
          <div className="title-wrapper">
            <h2>General</h2>
          </div>
          <General />
        </div>

        <div id='education-wrapper' className='section-wrapper'>
          <div className="title-wrapper">
            <h2>Education</h2>
            <button
              id='add-education'
              onClick={() => addItem('education')}>
              Add
            </button>
          </div>
          <table id='education-table'>
            <thead>
              <tr>
                <th scope='col'>Institution</th>
                <th scope='col'>Degree title</th>
                <th scope='col'>Programme</th>
                <th scope='col' className='date-col'>Start date</th>
                <th scope='col' className='date-col'>End date</th>
                <th scope='col' className='placeholder-col'>{/* placeholder: balances the table */}</th>
              </tr>
            </thead>
            <tbody>
              { educationItems.map(item =>
                <EducationItem key={item.id} id={item.id} onRemove={() => removeItem('education', item.id)} />
              ) }
            </tbody>
          </table>
        </div>

        <div id='experience-wrapper' className='section-wrapper'>
          <div className="title-wrapper">
            <h2>Experience</h2>
            <button id='add-experience'
              onClick={() => addItem('experience')}>
              Add
            </button>
          </div>
          <table id='experience-table'>
            <thead>
              <tr>
                <th scope='col'>Organisation</th>
                <th scope='col'>Role</th>
                <th scope='col'>Main responsibilities</th>
                <th scope='col' className='date-col'>Start date</th>
                <th scope='col' className='date-col'>End date</th>
                <th scope='col' className='placeholder-col'>{/* placeholder: balances the table */}</th>
              </tr>
            </thead>
            <tbody>
              { experienceItems.map(item =>
                <ExperienceItem key={item.id} id={item.id} onRemove={() => removeItem('experience', item.id)} />
              ) }
            </tbody>
          </table>
        </div>

      </div>
    </>
  )
}

export default App
