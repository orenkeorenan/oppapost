import React from "react";

interface CardProps {
  title: string;
  description: string;
}

const Card: React.FC<CardProps> = ({ title, description }) => {
  return (
    <div
        style={{
            flex: "1 1 8rem",
            maxWidth: "12rem",
            minWidth: "8rem",
            display: "flex",
            flexDirection: "column",
            gap: ".5rem",
        }}
        >
        <div
            style={{
                width: "100%",
                aspectRatio: "7/4",
                border: "1px solid black",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            Picture
        </div>
        <h2 >{title}</h2>
        <p >{description}</p>
    </div>
  );
};

export default Card;
