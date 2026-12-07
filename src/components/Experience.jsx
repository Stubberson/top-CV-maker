function ExperienceItem({ id, onRemove }) {
    return (
        <>
            <form id="experience-form" action="">
                <label>
                    Organisation name: <input type="text" name="organisation" />
                </label>
                <label>
                    Position title: <input type="text" name="position-title" />
                </label>
                <label>
                    Main responsibilities: <textarea name="responsibilities" placeholder="Type your responsibilities here..." />
                </label>
                <label>
                    Start date: <input type="date" name="start-date"/>
                </label>
                <label>
                    End date: <input type="date" name="end-date"/>
                </label>
                
                <button className="preview-item" onClick={event => event.preventDefault()}>Preview</button>
                <button className="remove-item" onClick={onRemove}>Remove</button>
            </form>
        </>
    )
}

export default ExperienceItem