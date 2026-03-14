import React from 'react'

function SearchBar({searchItem,setSearchItem}) {
  return (
    <div className='p-4'>
        <input
        type='text'
        placeholder='Search By Author'
        className='border p-2 w-full rounded'
        value={searchItem}
        onChange={(e)=>setSearchItem(e.target.value)}
        />
    </div>
  )
}

export default SearchBar