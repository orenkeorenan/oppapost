import React from "react";

interface TestimonialCardProps {
    userPicture?: string; // optional now
    username: string;
    starRating: number; // 1-5
    timeAgo: string; // e.g., "2 hours ago"
    photos?: string[]; // optional small photos
    description: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
    username,
    starRating,
    timeAgo,
    photos = [],
    description,
}) => {
  return (
    <div
        style={{
            flex: "0 1 20rem", // responsive width, shrinks if needed
            border: "1px solid #ddd",
            borderRadius: "0.5rem",
            padding: "1rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
            backgroundColor: "#fff",
        }}
    >
        {/* User info */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div
                style={{
                    width: "3rem",
                    height: "3rem",
                    borderRadius: "50%",
                    border: "1px solid black",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "0.8rem",
                    color: "#555",
                }}
            >
                User
            </div>
            <div>
                <div style={{ fontWeight: "bold" }}>{username}</div>
                <div style={{ fontSize: "0.8rem", color: "#555" }}>
                    {starRating} ⭐ • {timeAgo}
                </div>
            </div>
        </div>

        {/* Optional photos */}
        {photos.length > 0 && (
            <div style={{ display: "flex", gap: "0.25rem" }}>
                {photos.map((_, idx) => (
                    <div
                        key={idx}
                        style={{
                            width: "3rem",
                            height: "3rem",
                            border: "1px solid black",
                            borderRadius: "0.25rem",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontSize: "0.7rem",
                            color: "#555",
                        }}
                    >
                        Img
                    </div>
                ))}
            </div>
        )}

        {/* Description */}
        <p style={{ fontSize: "0.9rem", color: "#333" }}>{description}</p>
    </div>
  );
};

export default TestimonialCard;
