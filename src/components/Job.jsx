import React from 'react'

function Job({ title, state, startDate }) {
  const date = new Date(startDate).toString();

  
  
  
  

  return (
    <div className='sm:min-w-[40%] min-w-full bg-zinc-500 p-6'>
      <h1>{title}</h1>
      <span>{state}</span>
      <span>{date}</span>
      <div>

      </div>
    </div>
  )
}

export default Job