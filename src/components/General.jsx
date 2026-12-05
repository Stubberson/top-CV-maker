function General() {
    return (
        <>
            <form id="general-form" action="">
                <label>
                    First name(s): <input type="text" name="first-name" />
                </label>
                <label>
                    Last name: <input type="text" name="last-name" />
                </label>
                <label>
                    Email: <input type="email" name="email" placeholder="example@email.com"/>
                </label>
                <label>
                    Place of residence: <input type="text" name="location" />
                </label>
            </form>
        </>
    )
}

export default General