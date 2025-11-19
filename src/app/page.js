"use client";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import About from "./components/About";
import Carousel from "./components/Carousel";
import SelectedWork from "./components/SelectedWork";
import { useState } from "react";

import Cta from "./components/Cta";
import Skills from "./components/Skills";
import Banner from "./components/Banner";
import Footer from "./components/Footer";

export default function Home() {

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
          <Nav />
          <Hero />
          <About />
          <Carousel />
          <SelectedWork />
          <Cta />
          <Skills />
          <Banner />
          <Footer />
      </div>
    </div>
  );
}
