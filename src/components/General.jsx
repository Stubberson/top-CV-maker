import '../styles/General.css'

function General() {
    return (
        <>
            <div id="name-wrapper" className='box-wrapper'>
                <label htmlFor='full-name'>Full name</label>
                <input type="text" name="full-name" />
            </div>

            <div id="dob-wrapper" className="box-wrapper">
                <label htmlFor="dob-wrapper">Date of birth</label>

                <div>
                    <label htmlFor="dob-year">Year</label>
                    <input type="number" min={1900} max={2025} name='dob-year' />

                    <label htmlFor="dob-month">Month</label>
                    <input type="number" min={1} max={12} name='dob-month' />

                    <label htmlFor="dob-day">Day</label>
                    <input type="number" min={1} max={31} name='dob-day' />
                </div>
            </div>


            <div id="location-email-wrapper" className='box-wrapper'>
                <div>
                    <label htmlFor='location'>Place of residence</label>
                    <input type="text" name="location" />
                </div>

                <div>
                    <label htmlFor='email'>E-mail</label>
                    <input type="email" name="email" size="10" placeholder="example@email.com"/>
                </div>
            </div>
        </>
    )
}

export default General