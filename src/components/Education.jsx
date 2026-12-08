import '../styles/Tables.css'

function EducationItem({ id, onRemove }) {
    return (
        // return a table row that's added onto education table
        <tr className='education-item'>
            <td><input type="text" name="instituiton" placeholder='e.g. Aalto University' /></td>
            <td><input type="text" name="degree-title" placeholder='e.g. MSc' /></td>
            <td><input type="text" name="programme" placeholder='e.g. Geoinformatics' /></td>
            <td><input type="date" name="start-date"/></td>
            <td><input type="date" name="end-date"/></td>
            
            <td><button className="remove-item" onClick={onRemove}>Remove</button></td>
        </tr>
    )
}

export default EducationItem