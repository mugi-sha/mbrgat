import React from "react";
import Header from "./homefiles/Header";
import Content from "./homefiles/Content";
import Footer from "./homefiles/Footer";
import Sidebar from "./homefiles/Sidebar";

function About() {
  return (
    <>
      <Header />
      <div className="flex flex-1 flex-col md:flex-row">
        <Sidebar />
        <Content title="About Us">
          <p>
            This project is built with React and styled with Tailwind CSS.
          </p>
          <p>Replace this text with a short description of your project.</p>
        </Content>
      </div>
      <Footer />
    </>
  );
}

export default About;