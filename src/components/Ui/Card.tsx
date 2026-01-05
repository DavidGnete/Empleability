"use client";
import React from "react";
import styled from "styled-components";

interface CardProps {
  title: string; // Required title for the card
  description?: string; // Optional description text
  imageUrl?: string; // Optional image URL for the card
  onClick?: () => void; // Optional click handler for interactivity
}


// Main card container with hover effects and fixed dimensions
const CardContainer = styled.div`
  width: 300px;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  background-color: #ffffff;
  overflow: hidden;
  cursor: pointer; // Indicates clickable card
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px); // Subtle lift effect on hover
    box-shadow: 0 12px 25px rgba(0, 0, 0, 0.18); // Enhanced shadow for depth
  }
`;

// Image component with responsive sizing and cover fit
const CardImage = styled.img`
  width: 100%;
  height: 160px;
  object-fit: cover; // Ensures image fills container without distortion
`;

// Content wrapper for text elements with padding
const CardContent = styled.div`
  padding: 16px;
`;

// Title styling with semantic hierarchy
const CardTitle = styled.h3`
  margin: 0 0 8px 0;
  font-size: 1.2rem;
  color: #333;
`;

// Description styling for secondary text
const CardDescription = styled.p`
  margin: 0;
  font-size: 0.95rem;
  color: #666;
  line-height: 1.4;
`;

export const Card: React.FC<CardProps> = ({
  title,
  description,
  imageUrl,
  onClick,
}) => {
  return (
    <CardContainer onClick={onClick}>
      {/* Conditionally render image if provided */}
      {imageUrl && <CardImage src={imageUrl} alt={title} />}
      <CardContent>
        <CardTitle>{title}</CardTitle>
        {/* Conditionally render description if provided */}
        {description && (
          <CardDescription>{description}</CardDescription>
        )}
      </CardContent>
    </CardContainer>
  );
};
