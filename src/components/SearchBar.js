import './SearchBar.css';
import { useState } from 'react';

function SearchBar({ onSubmit }) {
    // const handleClick = () => {
    //     onSubmit('cars');
    // };


    const[term, setTerm] = useState('');

    const handleFormSubmit = (event) => {
        event.preventDefault();

        // console.log('I need to tell the parent about some data');
        // onSubmit('cars');

        onSubmit(
            // NEVER EVER EVER DO THIS
            // document.querySelector('input').value
            term
        );
    };

    const handleChange = (event) => {
        // console.log(event.target.value);
        setTerm(event.target.value);
    };

    return <div className="search-bar">
        <form onSubmit={handleFormSubmit}>
            <label>Enter Search Term</label>
            <input value={term} onChange={handleChange}/>
        </form>
        



        {/* <button onClick={handleClick}>Click me</button> */}

    </div>;
}

export default SearchBar;