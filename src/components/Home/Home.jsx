import React from "react";
import Hero from "../Hero";
import Categories from "./Categories/Categories";
import NewArrival from "./NewArrivals/NewArrival";
import PromoBanner from "./PromoBanner/PromoBanner";
import BestSeller from "./BestSeller/BestSeller";
import CountDown from "./Countdown/CountDown";
import Testimonials from "./Testimonials/Testimonials";
import Newsletter from "../Common/Newsletter";

const Home = () => {
  return (
    <div>
      <Hero />
      <Categories />
      <NewArrival />
      <PromoBanner />
      <BestSeller />
      <CountDown />
      <Testimonials />
      <Newsletter />
    </div>
  );
};

export default Home;


