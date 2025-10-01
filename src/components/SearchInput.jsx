/**
 * @param {object} props
 * @property {ReactNode} onChange
 * @property {ReactNode} onSubmit 
 * @property {ReactNode} onClick - click search character
 * @returns 
 */

const SearchInput = ({setSearch, onClick}) =>{
    return (
      <div className="flex justify-center items-center my-8">
        <form
          className="max-w-[600px] w-full bg-white flex rounded-4xl mb-8 overflow-hidden shadow-2xl"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="search"
            name="search"
            placeholder="Cari Karakter..."
            autoComplete="off"
            className="flex-1 border-none outline-none px-5 py-[15px]"
            onChange={(e) => setSearch(e.target.value)} 
          />
          <button
            className="bg-[#2575fc] text-white border-none px-[25px] py-[15px] text-base cursor-pointer transition duration-300 rounded"
            onClick={onClick}
            type="submit"
          >
            Search
          </button>
        </form>
      </div>
    );
}

export default SearchInput;