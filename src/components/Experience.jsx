import '../styles/Tables.css'

function ExperienceItem({ id, onRemove }) {
    return (
        <tr className='experience-item'>
            <td><textarea autoComplete='off' name='organisation' placeholder='e.g. Microsoft' /></td>
            <td><textarea autoComplete='off' name='role' placeholder='e.g. Data Scientist' /></td>
            <td><textarea autoCorrect='off' name='responsibilities' placeholder='- Development of data pipelines' /></td>
            <td><input type="date" name="start-date"/></td>
            <td><input type="date" name="end-date"/></td>
            
            <td><button className="remove-item" onClick={onRemove}>Remove</button></td>
        </tr>
    )
}

export default ExperienceItem