import React from "react";
import TestimonialCard from "./TestimonialCard";
import CardLayout from "../CardSection/layout";

const testimonialsData = [
  {
    userPicture: "/user1.jpg",
    username: "Alice",
    starRating: 5,
    timeAgo: "3 hours ago",
    photos: ["/photo1.jpg", "/photo2.jpg"],
    description: "Great service, very fast shipping!",
  },
  {
    userPicture: "/user1.jpg",
    username: "Bob",
    starRating: 4.5,
    timeAgo: "2 hours ago",
    photos: ["/photo1.jpg", "/photo2.jpg"],
    description: "Excellent quality, will buy again.",
  },
  {
    userPicture: "/user1.jpg",
    username: "Siska",
    starRating: 4.9,
    timeAgo: "18 hours ago",
    photos: ["/photo1.jpg", "/photo2.jpg"],
    description: "superb product, highly recommend!",
  },
  {
    userPicture: "/user1.jpg",
    username: "Jonathan",
    starRating: 4.7,
    timeAgo: "8 hours ago",
    photos: ["/photo1.jpg", "/photo2.jpg"],
    description: "Very satisfied with my purchase.",
  },

  
  // add more testimonials
];

function Testimonials() {
  return (
    <div style={{ padding: "0 1rem", maxWidth: "1200px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Testimonials</h2>
      <div
        style={{
            display: "flex",
            gap: "1rem",
            overflow:"none"
        }}
      >

        {testimonialsData.map((testimonial, idx) => (
          <TestimonialCard key={idx} {...testimonial} />
        ))}
      </div>
    </div>
  );
}

export default Testimonials;
