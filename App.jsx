import React from 'react';

// Layout
import Ticker from './components/layout/Ticker';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingBtns from './components/layout/FloatingBtns';

// Sections
import Hero from './components/sections/Hero';
import QuickBooking from './components/sections/QuickBooking';
import Offers from './components/sections/Offers';
import AboutUs from './components/sections/AboutUs';
import Cinema from './components/sections/Cinema';
import Restaurant from './components/sections/Restaurant';
// ... baaki imports yaha aayenge

function App() {
  return (
    <div className="bg-black text-white font-sans overflow-x-hidden pt-[112px]">
      {/* Header Elements */}
      <Ticker />
      <Navbar />
      
      {/* Main Page Content */}
      <main>
        <Hero />
        <QuickBooking />
        <Offers />
        <AboutUs />
        <Cinema />
        <Restaurant />
      </main>

      {/* Footer Elements */}
      <Footer />
      <FloatingBtns />
    </div>
  );
}

export default App;