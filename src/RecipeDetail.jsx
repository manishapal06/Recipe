import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    axios.get(`https://dummyjson.com/recipes/${id}`)
      .then(res => setRecipe(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!recipe) return <div>Loading...</div>;

  return (
    <div>
      <h2>{recipe.name}</h2>
      <img src={recipe.image} alt={recipe.name} style={{ width: "300px" }} />
      <p><strong>Instructions:</strong></p>
      <ul>
        {recipe.instructions.map((step, index) => <li key={index}>{step}</li>)}
      </ul>
    </div>
  );
};

export default RecipeDetail;
