import '../styles/General.css'

function General() {
    return (
        <>
            <div id="name-wrapper" className='box-wrapper'>
                <label htmlFor='full-name'>Full name</label>
                <input type="text" id="full-name" />
            </div>

            <div id="dob-wrapper" className="box-wrapper">
                <span>Date of birth</span>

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
                    <label htmlFor='location'>Place of residence</label>
                    <input type="text" id="location" />
                </div>

                <div>
                    <label htmlFor='email'>E-mail</label>
                    <input type="email" id="email" autoComplete='on' size="10" placeholder="example@email.com"/>
                </div>
            </div>
        </>
    )
}

export default General