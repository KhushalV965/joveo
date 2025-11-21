import React from 'react'

function NavBar() {
    return (
        <div className='sm:max-w-[80vw] w-screen h-16 flex justify-between items-center  px-5 mx-auto'>
            <div className="w-full nav-links flex justify-baseline text-sm gap-4">
                <div className="logo ">
                    <h1>Logo</h1>
                </div>

                <span>Stories</span>
                <span>Our Categories</span>
                <span>Join Us</span>

            </div>
            <div className="right ">
                <span>Fav</span>
            </div>
        </div>
    )
}

export default NavBar