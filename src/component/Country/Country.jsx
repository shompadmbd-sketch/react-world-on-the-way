import React, { useState } from 'react';
import './Country.css'

const Country = ({country, handleVisitedCountries, handleVisitedFlag}) => {
    const [visited, setvisited] = useState(false);
    // console.log(country.area.area)
    console.log(handleVisitedCountries)
    const handleVisited = () =>{
        // 1.no rules
    //   if(visited){
    //     setvisited(false)
    //   }
    //   else{
    //     setvisited(true)
    //   }
    // 2. rules 
    // setvisited(visited? false: true);
    // 3.system
    setvisited(!visited);
    handleVisitedCountries(country)
    }
    return (
        // <div className={`country border-lg text-center ${visited ? 'country-visited' : 'country-not-visited'}`}>
            <div className={`country ${visited && 'country-visited'}`}>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {
            country.area.area > 300000 ? "Big Country" : 'small country'
            }</p>
            <button onClick={handleVisited}>
               {visited ? 'visited' : 'Not visited'}
            </button>
            <button onClick={() =>{ handleVisitedFlag(country?.flags?.flags?.png)}}>Add visited Flag</button>
        </div>
    );
};

export default Country;


/**
 * 1. inline css(style object)
 * 2.
 * 
*/