// src/App.js
import React, { useState } from 'react';
import blogPosts from './blogdata';
import './App.css';

function App() {
  const [expandedPost, setExpandedPost] = useState(null);

  const toggleReadMore = (id) => {
    setExpandedPost(expandedPost === id ? null : id);
  };

  return (
    <div className="App">
      <h1>English Sci-Fi Blog</h1>
      <div className="blog-container">
        {blogPosts.map(post => (
          <div className="blog-card" key={post.id}>
            <img src={post.image} alt={post.title} className="blog-image" />
            <h2>{post.title}</h2>
            <p>{expandedPost === post.id ? post.fullContent : post.shortContent}</p>
            <button onClick={() => toggleReadMore(post.id)}>
              {expandedPost === post.id ? 'Show Less' : 'Read More'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
