// src/components/Bookshelf/Bookshelf.jsx
import { useState } from 'react'; // importujemo useState da bismo mogli da držimo stanje

const Bookshelf = () => {
  // 2️⃣ Definisanje inicijalnog stanja
  const [books, setBooks] = useState([
    { title: 'Fourth Wing', author: 'Rebecca Yarros' },
    { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
  ]); // books čuva listu knjiga

  const [newBook, setNewBook] = useState({ title: '', author: '' }); 
  // newBook čuva vrednosti input polja dok korisnik kuca

  // 3a️⃣ Event handler za promenu inputa
  const handleInputChange = (event) => {
    const { name, value } = event.target; 
    // uzimamo ime input polja i njegovu vrednost
    setNewBook({
      ...newBook, // kopiramo prethodne vrednosti newBook
      [name]: value, // ažuriramo samo polje koje se menja
    });
  };

  // 3b️⃣ Event handler za submit forme
  const handleSubmit = (event) => {
    event.preventDefault(); // sprečavamo da se forma reloaduje
    setBooks([...books, newBook]); 
    // dodajemo novu knjigu u listu books koristeći spread operator
    setNewBook({ title: '', author: '' }); 
    // resetujemo formu na prazne vrednosti
  };

  return (
    <div className="bookshelfDiv">
      <div className="formDiv">
        <h3>Add a Book</h3>
        {/* 4️⃣ Forma */}
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="title">Title: </label>
            <input
              type="text"
              id="title"
              name="title" 
              value={newBook.title} 
              onChange={handleInputChange} 
              placeholder="Book title"
              required
            />
          </div>
          <div>
            <label htmlFor="author">Author: </label>
            <input
              type="text"
              id="author"
              name="author" 
              value={newBook.author} 
              onChange={handleInputChange} 
              placeholder="Book author"
              required
            />
          </div>
          <button type="submit">Add Book</button>
        </form>
      </div>

      {/* 5️⃣ Mapiranje knjiga */}
      <div className="bookCardsDiv">
        {books.map((book, index) => (
          <div key={index} className="bookCard">
            <h4>{book.title}</h4>
            <p>{book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookshelf;

