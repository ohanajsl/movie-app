import React from "react"

const Search = ({searchTerm, setsearch}) => {
    return(
        <div className="search">
            <div>
                <img src="./search.svg" alt="search img" />
                <input type="text" placeholder="search for thousands of movies" value={searchTerm} onChange={(event) => setsearch(event.target.value)}/>
            </div>
        </div>
    )
}

export default Search