"use client";
import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";

// ✅ Validation Schema
const RecipeSchema = Yup.object().shape({
  category: Yup.string().required("Please select food category"),
  people: Yup.number()
    .min(1, "Minimum 1 person required")
    .required("Enter number of people"),
  cuisine: Yup.string().required("Please select cuisine type"),
  image: Yup.mixed().required("Please upload an ingredient image"),
});

export default function RecipeForm() {
  const [suggestions, setSuggestions] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  // 🧠 Submit Form Handler
  const handleSubmit = async (values) => {
    setLoading(true);
    setSuggestions([]);
    setSelectedRecipe(null);

    const formData = new FormData();
    formData.append("image", values.image);
    formData.append("category", values.category);
    formData.append("people", values.people);
    formData.append("cuisine", values.cuisine);

    try {
      const res = await fetch("http://localhost:5000/api/generate-recipes", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setSuggestions(data.recipes || []);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🧾 Fetch Full Recipe
  const handleRecipeClick = async (recipeTitle) => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/get-recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: recipeTitle }),
      });
      const data = await res.json();
      setSelectedRecipe(data.recipe);
    } catch (error) {
      console.error("Error fetching recipe:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0f0f0f] text-white min-h-screen py-16 px-6 font-sans">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-center text-green-400 mb-10"
      >
        AI Recipe Generator 
      </motion.h1>

      <Formik
        initialValues={{
          category: "Veg",
          people: "",
          cuisine: "Indian",
          image: null,
        }}
        validationSchema={RecipeSchema}
        onSubmit={handleSubmit}
      >
        {({ setFieldValue, values }) => (
          <Form className="max-w-2xl mx-auto bg-[#1a1a1a] p-8 rounded-2xl shadow-lg space-y-6">
            {/* Image Upload */}
            <div>
              <label className="block text-gray-300 mb-2">
                Upload Ingredient Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const file = event.target.files[0];
                  setFieldValue("image", file);
                  if (file) setPreview(URL.createObjectURL(file));
                }}
                className="w-full bg-[#0f0f0f] text-gray-300 p-3 rounded-lg border border-gray-700"
              />
              <ErrorMessage
                name="image"
                component="div"
                className="text-red-400 text-sm mt-1"
              />

              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-32 h-32 mt-3 rounded-lg object-cover border border-gray-700"
                />
              )}
            </div>

            {/* 🥗 Food Category */}
            <div>
              <label className="block text-gray-300 mb-2">Food Category</label>
              <Field
                as="select"
                name="category"
                className="w-full bg-[#0f0f0f] text-gray-300 p-3 rounded-lg border border-gray-700"
              >
                <option value="Veg">Veg</option>
                <option value="Non-Veg">Non-Veg</option>
              </Field>
              <ErrorMessage
                name="category"
                component="div"
                className="text-red-400 text-sm mt-1"
              />
            </div>

            {/* 🍽️ Number of People */}
            <div>
              <label className="block text-gray-300 mb-2">
                For How Many People?
              </label>
              <Field
                name="people"
                type="number"
                placeholder="e.g. 2"
                className="w-full bg-[#0f0f0f] text-gray-300 p-3 rounded-lg border border-gray-700"
              />
              <ErrorMessage
                name="people"
                component="div"
                className="text-red-400 text-sm mt-1"
              />
            </div>

            {/* 🌎 Cuisine Type */}
            <div>
              <label className="block text-gray-300 mb-2">Cuisine Type</label>
              <Field
                as="select"
                name="cuisine"
                className="w-full bg-[#0f0f0f] text-gray-300 p-3 rounded-lg border border-gray-700"
              >
                <option value="Indian">Indian</option>
                <option value="Italian">Italian</option>
                <option value="Chinese">Chinese</option>
                <option value="Mexican">Mexican</option>
                <option value="Other">Other</option>
              </Field>
              <ErrorMessage
                name="cuisine"
                component="div"
                className="text-red-400 text-sm mt-1"
              />
            </div>

            {/* 🍳 Submit */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-3 rounded-lg transition"
            >
              {loading ? "Generating Recipes..." : "Generate Recipe Suggestions "}
            </motion.button>
          </Form>
        )}
      </Formik>

      {/* 🔄 Loader */}
      {loading && (
        <p className="text-center mt-8 text-gray-400">
          Please wait while our AI chef is cooking... 👨‍🍳
        </p>
      )}

      {/* 🧠 Recipe Suggestions */}
      {!loading && suggestions.length > 0 && !selectedRecipe && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-12 max-w-3xl mx-auto grid md:grid-cols-2 gap-6"
        >
          {suggestions.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-[#1a1a1a] p-6 rounded-xl cursor-pointer hover:border-green-500 border border-transparent transition"
              onClick={() => handleRecipeClick(item)}
            >
              <h3 className="text-xl font-semibold text-green-400">{item}</h3>
              <p className="text-gray-400 mt-2">Click to view full recipe</p>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* 🍽️ Full Recipe */}
      {selectedRecipe && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto bg-[#1a1a1a] mt-12 p-8 rounded-2xl shadow-lg"
        >
          <h3 className="text-2xl font-bold text-green-400 mb-4">Full Recipe</h3>
          <p className="text-gray-300 whitespace-pre-line leading-relaxed">
            {selectedRecipe}
          </p>
        </motion.div>
      )}
    </div>
  );
}
