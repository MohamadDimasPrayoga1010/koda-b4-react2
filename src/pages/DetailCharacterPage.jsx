import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
 /**
   * 
   * @type {[Object, Function]} State untuk menyimpan data karakter
   */

const DetailCharacterPage = () => {
  const { id } = useParams();
  const [character, setCharacter] = useState([]);

  useEffect(() => {
    async function getDataCharacter() {
      try {
        const res = await fetch(
          `https://rickandmortyapi.com/api/character/${id}`
        );
        const data = await res.json();
        setCharacter(data);
      } catch (err) {
        console.error("Error fetch character", err);
      }
    }

    getDataCharacter();
  }, [id]);


  return (
    <div className="flex justify-center items-center h-screen">
      <div className="bg-white w-[300px] p-6 rounded-xl shadow-xl">
        <div className="flex flex-col items-center">
          {character ? (
            <>
              <img
                src={character.image}
                alt={character.name}
                className="w-48 h-48 shadow-lg"
              />
              <div>
                <h1 className="text-2xl font-bold mt-4">{character.name}</h1>
                <p className="mt-2 flex justify-between text-lg font-normal">
                  Status : <span>{character.status}</span>
                </p>
                <p className="mt-1 flex justify-between text-lg font-normal">
                  Species : <span>{character.species}</span>
                </p>
                <p className="mt-1 flex justify-between text-lg font-normal">
                  Gender : <span>{character.gender}</span>
                </p>
              </div>
            </>
          ) : (
            <p className="text-center">Data tidak ditemukan</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailCharacterPage;
