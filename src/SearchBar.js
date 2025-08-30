import React from 'react';

const SearchBar = ({ setSearchTerm, searchMovies }) => {
    const handleInputChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        searchMovies(e.target[0].value); // Use the input value directly
    };

    return (
        <form className="search-bar" onSubmit={handleSearch}>
            <input type="text" onChange={handleInputChange} placeholder="Search for movies..." />
            <button type="submit">Search</button>
        </form>
    );
};

export default SearchBar;
