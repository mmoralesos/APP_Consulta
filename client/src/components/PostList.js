// client/src/components/PostList.js
import React, { useState, useEffect } from 'react';

function PostList() {
  // 'posts' guardará la lista de artículos, inicia como un array vacío.
  const [posts, setPosts] = useState([]);
  // 'loading' nos ayudará a mostrar un mensaje mientras se cargan los datos.
  const [loading, setLoading] = useState(true);

  // useEffect se ejecuta cuando el componente se monta por primera vez.
  useEffect(() => {
    // Hacemos la llamada fetch a nuestra API.
    fetch('http://localhost:3001/api/posts')
      .then(response => response.json())
      .then(data => {
        setPosts(data); // Guardamos los datos recibidos en el estado.
        setLoading(false); // Cambiamos el estado de carga a falso.
      })
      .catch(error => {
        console.error('Error al obtener los posts:', error);
        setLoading(false); // También paramos la carga si hay un error.
      });
  }, []); // El array vacío [] asegura que esto se ejecute solo una vez.

  // Mostramos un mensaje de carga si los datos aún no han llegado.
  if (loading) {
    return <p>Cargando posts...</p>;
  }

  // Una vez cargados, mostramos la lista de posts.
  return (
    <div className="post-list">
      {posts.map(post => (
        <article key={post.id} className="post-preview">
          <h2>{post.title}</h2>
          <p>{post.content.substring(0, 100)}...</p> {/* Mostramos un extracto */}
          <span>Por: {post.author}</span>
        </article>
      ))}
    </div>
  );
}

export default PostList;