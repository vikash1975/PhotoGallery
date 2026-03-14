
import React,{useReducer,useState,useCallback} from 'react'
import useFetchPhotos from './hooks/useFetchPhotos'
import FavouriteReducer, {initialState } from './reducer/FavouriteReducer';
import SearchBar from './components/SearchBar';
import Gallery from './components/Gallery';


function App() {
    const {photos, loading,error}=useFetchPhotos();
    const [state,dispatch]=useReducer(FavouriteReducer,initialState);
    const [searchItem,setSearchItem]=useState("");
    const handleSearch=useCallback((value)=>{
        setSearchItem(value)
    },[]);

    if(loading) return <p className='text-center mt-10'>Loading...</p>
    if(error) return <p className='text-center mt-10'>{error}</p>
  return (
    <div>
        <SearchBar 
        searchItem={searchItem}
        setSearchItem={(e)=>handleSearch(e)}
        />

        <Gallery 
        photos={photos}
        searchItem={searchItem}
        favourites={state.favourites}
        dispatch={dispatch}
        />
    </div>
  )
}

export default App