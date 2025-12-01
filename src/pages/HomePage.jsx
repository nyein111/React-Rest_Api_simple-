import React from 'react';
import Header from '../layout/Header';
import Body from '../layout/Body';
import Footer from '../layout/Footer';

function HomePage({ name }) {
  return (
    <div>
      <Header />
      <Body />
      <Footer name={name} />
    </div>
  );
}

export default HomePage;
