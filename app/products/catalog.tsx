"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { categories, findProducts } from "@/lib/catalog";
import { Cards } from "@/components/cards";

export default function Catalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const results = findProducts(query, category);
  const reduce = useReducedMotion();
  return (
    <>
      <div className="filters">
        <div
          role="group"
          aria-label="Filter by category"
          className="filters-list"
        >
          {["All", ...categories].map((item) => (
            <button
              key={item}
              aria-pressed={item === category}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="search-field">
          <Search size={18} />
          <input
            type="search"
            aria-label="Search catalog"
            placeholder="Search by name or model"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <p className="count" role="status">
        {results.length} {results.length === 1 ? "product" : "products"}
      </p>
      {results.length ? (
        <motion.div
          key={category}
          initial={reduce ? false : { y: 6 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.24 }}
        >
          <Cards items={results} priority />
        </motion.div>
      ) : (
        <div className="py-14 text-center">
          <h2>No matches</h2>
          <button
            className="text-link mt-5"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
