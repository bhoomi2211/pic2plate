"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaFacebook, FaInstagram, FaGithub } from "react-icons/fa";

export default function Home() {
  return (
    <div className="bg-[#0f0f0f] text-white font-sans min-h-screen overflow-x-hidden">
      {/* 🌿 Navbar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="flex justify-between items-center px-10 py-6 bg-[#141414] shadow-lg sticky top-0 z-50"
      >
        <h1 className="text-2xl font-bold text-green-400">AI Recipe Generator</h1>

        <ul className="hidden md:flex space-x-8 text-gray-300">
          {["Home", "How It Works", "Recipes", "Contact"].map((item) => (
            <motion.li
              key={item}
              whileHover={{ scale: 1.1, color: "#4ade80" }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <a href="#" className="transition">
                {item}
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="space-x-4">
          <button className="bg-transparent border border-green-400 px-4 py-2 rounded-lg hover:bg-green-500 hover:text-black transition">
            Login
          </button>
          <button className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg font-semibold transition">
            Sign Up
          </button>
        </div>
      </motion.nav>

      {/* 🍲 Hero Section */}
      <section className="text-center py-24 bg-gradient-to-b from-[#141414] to-[#0f0f0f]">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-extrabold mb-4 text-green-400"
        >
          Turn Food Images into Recipes with AI 🍳
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-gray-400 text-lg max-w-2xl mx-auto"
        >
          Simply upload a photo of your meal — our AI detects all ingredients and
          instantly generates a step-by-step recipe for you to cook or recreate! 🤖✨
        </motion.p>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-10 flex flex-col md:flex-row items-center justify-center gap-4"
        >
          <label
            htmlFor="file-upload"
            className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg text-lg font-semibold cursor-pointer transition"
          >
            Upload Food Image
          </label>
          <input type="file" id="file-upload" className="hidden" />

          <button className="bg-transparent border border-green-400 hover:bg-green-500 hover:text-black px-6 py-3 rounded-lg text-lg font-semibold transition">
            Generate Recipe
          </button>
        </motion.div>
      </section>

      {/* ✨ How It Works Section */}
      <section className="py-20 px-10 grid md:grid-cols-3 gap-10 text-center">
        {[
          {
            title: "1️⃣ Upload Image",
            desc: "Upload any photo of your meal, dish, or ingredients.",
          },
          {
            title: "2️⃣ AI Detects Ingredients",
            desc: "Our deep learning model recognizes the key ingredients in your image.",
          },
          {
            title: "3️⃣ Get Recipe Instantly",
            desc: "The AI generates a detailed recipe with steps, ingredients, and cooking tips.",
          },
        ].map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-[#1a1a1a] p-8 rounded-2xl hover:scale-105 transition transform shadow-lg"
          >
            <h3 className="text-2xl font-semibold text-green-400 mb-3">
              {feature.title}
            </h3>
            <p className="text-gray-400">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* 🍕 Popular Generated Recipes */}
      <section className="py-20 bg-[#141414] text-center">
        <motion.h3
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-bold text-green-400 mb-10"
        >
          Popular AI-Generated Recipes
        </motion.h3>

        <div className="grid md:grid-cols-3 gap-8 px-10">
          {[
            {
              img: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80",
              label: "AI-Generated Salad Bowl 🥗",
            },
            {
              img: "https://thecookingjar.com/wp-content/uploads/2022/02/creamy-sausage-pasta-1-1.jpg",
              label: "Creamy Pasta with Basil 🍝",
            },
            {
              img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
              label: "Cheesy Veggie Pizza 🍕",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-[#1a1a1a] rounded-xl p-4 shadow-lg hover:shadow-green-500/20 transition"
            >
              <img
                src={item.img}
                alt={item.label}
                className="rounded-xl mb-4 w-full h-56 object-cover"
              />
              <p className="text-gray-300 font-medium">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🌱 Footer */}
      <footer className="bg-[#0f0f0f] py-10 text-center border-t border-gray-700">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center space-x-6 mb-4"
        >
          <a
            href="#"
            className="text-gray-400 hover:text-green-400 transition text-xl"
          >
            <FaFacebook />
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-green-400 transition text-xl"
          >
            <FaInstagram />
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-green-400 transition text-xl"
          >
            <FaGithub />
          </a>
        </motion.div>

        <p className="text-gray-500 text-sm">
          © 2025 AI Recipe Generator | Designed with 💚 by{" "}
          <span className="text-green-400 font-semibold">Bhoomi Agarwal</span>
        </p>
      </footer>
    </div>
  );
}
