import { useState, useEffect } from "react";
import axios from "axios";

const ManageRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token"); // admin JWT

  useEffect(() => {
    fetchPendingRecipes();
  }, []);

  // Fetch pending recipes for admin approval
  const fetchPendingRecipes = async () => {
    try {
      const res = await axios.get("http://localhost:3002/recipes/pending/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRecipes(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching recipes:", err);
      setLoading(false);
    }
  };

  const approveRecipe = async (id) => {
    try {
      await axios.put(
        `http://localhost:3002/recipes/${id}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchPendingRecipes(); // refresh list after approval
    } catch (err) {
      console.error("Error approving recipe:", err);
    }
  };

  const rejectRecipe = async (id) => {
    try {
      await axios.put(
        `http://localhost:3002/recipes/${id}/reject`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchPendingRecipes(); // refresh list after rejection
    } catch (err) {
      console.error("Error rejecting recipe:", err);
    }
  };

  const deleteRecipe = async (id) => {
    if (!window.confirm("Are you sure you want to delete this recipe?")) return;

    try {
      await axios.delete(`http://localhost:3002/recipes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPendingRecipes(); // refresh list after deletion
    } catch (err) {
      console.error("Error deleting recipe:", err);
    }
  };

  if (loading) return <p>Loading recipes...</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Recipes</h1>
      {recipes.length === 0 ? (
        <p>No pending recipes found</p>
      ) : (
        <table className="min-w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">Title</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {recipes.map((recipe) => (
              <tr key={recipe._id} className="text-center">
                <td className="p-2 border">{recipe.title}</td>
                <td className="p-2 border">{recipe.status}</td>
                <td className="p-2 border space-x-2">
                  {recipe.status === "pending" && (
                    <>
                      <button
                        className="bg-green-500 text-white px-3 py-1 rounded"
                        onClick={() => approveRecipe(recipe._id)}
                      >
                        Approve
                      </button>
                      <button
                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                        onClick={() => rejectRecipe(recipe._id)}
                      >
                        Reject
                      </button>
                    </>
                  )}
                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded"
                    onClick={() => deleteRecipe(recipe._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ManageRecipes;
