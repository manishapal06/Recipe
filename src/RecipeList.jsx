import { useEffect,useState } from "react";
import axios from "axios";
import RecipeCard from "./Recipecard";
const RecipeList =() => {
    const [recipes,srtRecipes]=useState([]);
    useEffect(()=>{
        axios.get("https://dummyjson.com/recipes")
        .then(res=>
            srtRecipes(res.data.recipes))
            .catch(err=> console.log(err));
        }, []);
        console.log(recipes)
        return (
            <div style={{display:"grid",gap:"1rem",gridTempleteColumns:"repeat(auto-fill,minmax(200px,1fr))"}}
            >
                {recipes.map(recipe => <RecipeCard key={recipe.id}recipe={recipe}/> )}
            </div>
        );
};
export default RecipeList;