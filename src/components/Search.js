import React from 'react';

const Search = ({ searchQuery, onSearchChange }) => {
    return (
        <div className="search-container">
            <input
                type="text"
                className="search-input"
                placeholder="Search..."
                value={searchQuery}
                onChange={onSearchChange}
            />
        </div>
    );
};

export default Search;