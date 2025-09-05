import React from "react";
import Hero from "./components/hero";
import FeaturedMeal from "./components/featured-meal";
import CategoryList from "./components/category-list";
import { withPublic } from "../../hoc/withPublic";

 function Home() {
  return (
    <main>
      <Hero />
      <FeaturedMeal />
      <CategoryList />
    </main>
  );
}
export default withPublic(Home)
