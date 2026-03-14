import React from 'react'

export const initialState={
    favourites:JSON.parse(localStorage.getItem("favourites"))||[]
};

export default function FavouriteReducer(state,action) {

    if(action.type==="TOGGLE_FAV"){

        const photo=action.payload;

        const isExist=state.favourites.some((item)=>item.id===photo.id);

        let newFavourites;
        
        if(isExist){
            newFavourites=state.favourites.filter((item)=>item.id!==photo.id);
        }else{
            newFavourites=[...state.favourites,photo];
        }

        localStorage.setItem("favourites",JSON.stringify(newFavourites));
    

  return {
    favourites:newFavourites
  }
    }

return state;
}
