import React from 'react'

function Header() {
    return (
        <div className='w-screen h-[60vh] flex items-center p-5 mt-10'>
            <div className="text w-1/2 align-right">
                <h1 className='sm:text-5xl font-semibold'>Flexible Opportunities, Real Impact</h1>
                <p className='text-lg my-4 '>Explore our range of contract roles designed for professionals who value flexibility, experience, and growth. Contribute your skills to meaningful projects while maintaining the freedom to shape your career path.</p>
                <button className='text-lg border-2 border-blue-600 px-5 py-2 rounded-4xl'>Explore</button>
            </div>
            <div className="img h-full w-1/2 bg-amber-700">
                <img src="https://png.pngtree.com/thumb_back/fh260/background/20211031/pngtree-abstract-bg-image_914283.png" alt="some image " className='object-cover w-full h-full' />
            </div>

        </div>
    )
}

export default Header