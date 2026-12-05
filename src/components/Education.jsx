function EducationItem({ id, onRemove }) {
    return (
        <>
            <form id="education-form" action="">
                <label>
                    School name: <input type="text" name="school" />
                </label>
                <label>
                    Title of study: <input type="text" name="study-title" />
                </label>
                <label>
                    Start date: <input type="date" name="start-date"/>
                </label>
                <label>
                    End date: <input type="date" name="end-date"/>
                </label>
                
                <button className="add-section" onClick={event => event.preventDefault()}>Add</button>
                <button className="remove-section" onClick={onRemove}>Remove</button>
            </form>
        </>
    )
}

export default EducationItem