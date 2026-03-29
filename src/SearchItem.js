

function SearchItem({serach,setSearch}) {
   

    return (
        <form className="searchForm" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="search">Search</label>
            <input
             id="search"
             type="test"
             role="searchbox"
             placeholder="Search Item"
             value={serach}
             onChange={(e) => setSearch(e.target.value)}
            />

        </form> 
    )
}



export default SearchItem
