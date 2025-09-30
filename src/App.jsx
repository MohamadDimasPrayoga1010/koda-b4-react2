import { useEffect, useState } from "react";
import "./App.css";
import SearchInput from "./components/SearchInput";
import Card from "./components/Card";

function App() {
  const [users, setUsers] = useState([]);
   const [search, setSearch] = useState("");
   const [filter, setFilter] = useState([])

  async function getData() {
    const res = await fetch("https://rickandmortyapi.com/api/character");
    const data = await res.json();
    setUsers(data.results);
    setFilter(data.results)
  }

  useEffect(() => {
    getData();
  }, []);

 function btnSearch() {
   if (search === "") {
     setFilter(users);
   } else {
     const result = users.filter((user) =>
       user.name.toLowerCase().includes(search.toLowerCase())
     );

     if (result.length === 0) {
       setFilter([{ name: "Data tidak ditemukan" }]);
     } else {
       setFilter(result);
     }
   }
 }

  return (
    <main>
      <SearchInput setSearch={setSearch} onClick={btnSearch}/>
      <section className="grid grid-cols-2 md:grid-cols-5 gap-6 mx-8 my-3">
        {filter.map((user) => (
          <Card key={user.id} image={user.image} name={user.name} />
        ))}
      </section>
    </main>
  );
}

export default App;
