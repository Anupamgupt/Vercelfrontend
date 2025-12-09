import React from 'react'

function NoResults({message}) {
  return (
    <div className='bg-white border border-gray-200 p-4 text-red-500'>
      {message}
    </div>
  )
}

export default NoResults
