import React, { useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa'; // Импорт иконок

const PostItem = ({ post }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <img src={post.profilePicture} alt={post.author} style={styles.avatar} />
        <strong>@{post.author}</strong>
      </div>
      <img src={post.imageUrl} alt="Post" style={styles.postImage} />
      <p>{post.text}</p>
      <div style={styles.tags}>
        {post.tags.map((tag, index) => (
          <span key={index} style={styles.tag}>#{tag} </span>
        ))}
      </div>
      <button onClick={() => setLiked(!liked)} style={styles.likeBtn}>
        {liked ? <FaHeart color="red" size={24} /> : <FaRegHeart size={24} />}
      </button>
    </div>
  );
};

const styles = {
  card: { border: '1px solid #ddd', borderRadius: '8px', padding: '15px', marginBottom: '20px', maxWidth: '400px', backgroundColor: '#fff' },
  avatar: { width: '40px', height: '40px', borderRadius: '50%', marginRight: '10px' },
  header: { display: 'flex', alignItems: 'center', marginBottom: '10px' },
  postImage: { width: '100%', borderRadius: '5px' },
  tag: { color: '#007bff', fontSize: '14px', marginRight: '5px' },
  likeBtn: { background: 'none', border: 'none', cursor: 'pointer', marginTop: '10px' }
};

export default PostItem;