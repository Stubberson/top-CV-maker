import '../styles/Tables.css'

function EducationItem({ id, onRemove, onOrder }) {
    return (
        // return a table row that's added onto education table
        <tr className='education-item' id={id}>
            <td><textarea autoComplete='off' name='institution' placeholder='e.g. Aalto University' /></td>
            <td><textarea autoComplete='off' name='degree' placeholder='e.g. MSc' /></td>
            <td><textarea autoComplete='off' name='programme' placeholder='e.g. Geoinformatics' /></td>
            <td><input type="date" name="start-date"/></td>
            <td><input type="date" name="end-date"/></td>
            
            <td>
                <button className="remove-item" onClick={onRemove}>Remove</button>
                <button className="order-backward" onClick={() => onOrder('backward')}></button>
                <button className="order-forward" onClick={() => onOrder('forward')}></button>
            </td>
        </tr>
    )
}

export default EducationItem