import React from 'react'
import { FaHeart } from 'react-icons/fa'
import { FaRegHeart } from 'react-icons/fa'

function PhotoCard({photo,isFav, dispatch}) {
  return (
    <div className='border rounded shadow p-2'>
        <img 
        src={photo.download_url}
        alt={photo.author}
        className='w-full h-48 object-cover rounded'
        />
        <div className='flex justify-between mt-2'>
            <p className='text-sm'>{photo.author}</p>

            <button onClick={()=>dispatch({type:"TOGGLE_FAV",payload:photo,})}>{isFav ? <FaHeart className='text-red-500'/>:<FaRegHeart />} </button>
        </div>
    </div>
  )
}

export default PhotoCard