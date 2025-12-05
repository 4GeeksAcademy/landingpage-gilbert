import React from "react";
import Navbar from "./Navbar";
import Jumbotron from "./Jumbotron";
import Card from "./Card";
import Footer from "./Footer";

export default function Home() {
  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <Jumbotron />

        <div className="row mt-4">
          <div className="col-md-3 mb-3">
            <Card 
              title="Card title"
              text="Lorem ipsum dolor sit amet."
              img="https://via.placeholder.com/500x325"
            />
          </div>

          <div className="col-md-3 mb-3">
            <Card 
              title="Card title"
              text="Lorem ipsum dolor sit amet."
              img="https://via.placeholder.com/500x325"
            />
          </div>

          <div className="col-md-3 mb-3">
            <Card 
              title="Card title"
              text="Lorem ipsum dolor sit amet."
              img="https://via.placeholder.com/500x325"
            />
          </div>

          <div className="col-md-3 mb-3">
            <Card 
              title="Card title"
              text="Lorem ipsum dolor sit amet."
              img="https://via.placeholder.com/500x325"
            />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
