import {Link} from "react-router-dom";
import {useState} from "react";
const RecipeCard=({recipe}) => {
    const [favorite,setFavorite]= useState(false);
    return (
        <div style={{border:"1px solid gray",padding:"10px"}}>
            <h3>{recipe.name}</h3>
            <p>Cuisine:{recipe.cuising}</p>
            <img src={recipe.image}
            alt={recipe.image} style={{width:"100%",height:"150px",objectFit:"cover"}} />
            <button onClick={()=> setFavourite(!favorite)}>
                {favorite ?"Unfavorite" : "Favorite"}
                </button>
                <br />
                <Link to={`/recipe/${recipe.id}`}
                >View Details</Link>
            
        </div>
    );
};
export default RecipeCard;