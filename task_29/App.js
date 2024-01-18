// Task 29: React Basics - Components and Props

import React from 'react';

// Functional Component
function Welcome(props) {
  return <h1>Welcome, {props.name}!</h1>;
}

// Component with Props
function Card(props) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px', borderRadius: '5px' }}>
      <h2>{props.title}</h2>
      <p>{props.description}</p>
      <p><strong>Price:</strong> ${props.price}</p>
    </div>
  );
}

// Main App Component
function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <Welcome name="John" />
      
      <h2>Product Cards</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        <Card 
          title="Product 1" 
          description="High-quality product with great features" 
          price="29.99"
        />
        <Card 
          title="Product 2" 
          description="Affordable and reliable solution" 
          price="19.99"
        />
        <Card 
          title="Product 3" 
          description="Premium option with advanced features" 
          price="49.99"
        />
      </div>
    </div>
  );
}

export default App;
