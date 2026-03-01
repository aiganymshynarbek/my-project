import React from 'react';
import PostItem from './PostItem';

const PostList = ({ posts }) => {
  return (
    <div style={styles.container}>
      {posts.map((post, index) => (
        <PostItem key={index} post={post} />
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center', 
    gap: '20px',          
    padding: '20px'
  }
};

export default PostList;