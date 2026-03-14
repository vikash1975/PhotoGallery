import React,{useMemo} from 'react'
import PhotoCard from './PhotoCard'


function Gallery({photos,searchItem, favourites,dispatch}) {
    const  filteredPhotos=useMemo(()=>{
        return photos.filter((photo)=>
        photo.author.toLowerCase().includes(searchItem.toLowerCase()))
    },[photos,searchItem])
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4'>
        {filteredPhotos.map((photo)=>(
            <PhotoCard 
            key={photo.id}
            photo={photo}
            dispatch={dispatch}
            isFav={favourites.some((fav)=>fav.id===photo.id)}
            />
        ))}
    </div>
  )
}

export default Gallery