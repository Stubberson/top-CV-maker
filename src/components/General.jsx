import '../styles/General.css'

function General() {
    return (
        <>
            <div id="name-wrapper" className='box-wrapper'>
                <h3>Full name</h3>
                <input type="text" id="full-name" />
            </div>

            <div id="dob-wrapper" className="box-wrapper">
                <h3>Date of birth</h3>

                <div>
                    <label htmlFor="dob-year">Year</label>
                    <input type="number" min={1900} max={2025} id='dob-year' />

                    <label htmlFor="dob-month">Month</label>
                    <input type="number" min={1} max={12} id='dob-month' />

                    <label htmlFor="dob-day">Day</label>
                    <input type="number" min={1} max={31} id='dob-day' />
                </div>
            </div>


            <div id="location-email-wrapper" className='box-wrapper'>
                <div>
                    <h3>Place of residence</h3>
                    <input type="text" id="location" />
                </div>

                <div>
                    <h3>E-mail</h3>
                    <input type="email" id="email" autoComplete='on' size="5" placeholder="example@email.com"/>
                </div>
            </div>
        </>
    )
}

export default General