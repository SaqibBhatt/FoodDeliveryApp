import React from 'react';
import Layout from '../../components/Layouts/Layout';
import "../../styles/HomeStyle.css";
import Section1 from './Section1';
import Section2 from './Section2';
import Section3 from './Section3';
import Section4 from './Section4';
import Section5 from './Section5';
import Section6 from './Section6';
import Section7 from './Section7';

function Home() {
  return (
    <>
      <Layout>
        {/* Home Section1 Hero Banner */}
        <Section1 />
        {/* Home Section2 About */}
        <Section2 />
        {/* Home Section3 Menu */}
        <Section3 />
        {/* Home Section4 Promotion */}
        <Section4 />
        {/* Home Section5 Shop */}
        <Section5 />
        {/* Home Section6 Blog */}
        <Section6 />
        {/* Home Section7 Contact */}
        <Section7 />
      </Layout>
    </>
  )
}

export default Home