const fetch = require('node-fetch');
async function buscarPost(id) {
  try {
    // Uso de Template Literals para URL dinámica
    const url = `https://jsonplaceholder.typicode.com/posts/${id}`;
    const res = await fetch(url);

    // // Fetch no lanza error en 404, por eso validamos res.ok
    // if (!res.ok) throw new Error("Post inexistente");

    const post = await res.json();
    
    console.log(`POST ENCONTRADO: ${post.title.toUpperCase()}`);
  } 
  catch (error) {
    console.log("El post no pudo ser hallado. Motivo:", error.message);
  }
}

// Pruebas
buscarPost(1);
buscarPost(9999)   