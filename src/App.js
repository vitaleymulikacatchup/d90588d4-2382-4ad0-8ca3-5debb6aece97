import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ConnectivityCloud from './components/ConnectivityCloud';
import GlobalNetwork from './components/GlobalNetwork';
import LeadingCompanies from './components/LeadingCompanies';
import HowCloudflareHelps from './components/HowCloudflareHelps';
import NewsResources from './components/NewsResources';
import GetStarted from './components/GetStarted';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <ConnectivityCloud />
        <GlobalNetwork />
        <LeadingCompanies />
        <HowCloudflareHelps />
        <NewsResources />
        <GetStarted />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}

export default App;