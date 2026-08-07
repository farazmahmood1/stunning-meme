
import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Values from '../components/Values';
import Services from '../components/Services';
import Projects from '../components/Projects';
import Journey from '../components/Journey';
import ExperienceSection from '../components/Experience';
import Skills from '../components/Skills';
import Reviews from '../components/Reviews';
import Contact from '../components/Contact';
import Ticker from '../components/Ticker';
import SpotifyTopTracks from '../components/SpotifyTopTracks';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Values />
      <Services />
      <Projects />
      <Journey />
      <ExperienceSection />
      <Skills />
      <Reviews />
      <SpotifyTopTracks />
      <Ticker />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
