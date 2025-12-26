import { useState, useEffect } from "react";

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(postsRes => setPosts(postsRes));
  }, []);

  return (
    <div>
      {posts.length === 0
        ? <div>No data</div>
        : <div>
            {posts.map(post => (
              <li key={post.id}>{post.title}</li>
            ))}
        </div>
      }
    </div>
  );
}

export default App;
