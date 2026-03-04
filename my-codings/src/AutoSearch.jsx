import React, { useEffect } from 'react';
import { useState } from 'react';


export default function AutoSearch() {

const[input, setInput] = useState("");
const[results, setResults] = useState([]);
const[showResults, setShowResults] = useState(false);
const[cache, setCache] = useState({});

  const FetchData = async () =>
  {
    if (cache[input]) {
      setResults(cache[input]);
      return;
    }
    const response = await fetch("https://dummyjson.com/recipes/search?q=" + input)
    const data = await response.json();
    setResults(data?.recipes);
    setCache({...cache, [input]: data?.recipes});
  }


  useEffect (() =>{
   const timer = setTimeout(() => {
     FetchData();
   }, 300);
   return () => clearTimeout(timer);

  }, [input])
  

    return (
    <div className='App'>
      <h1>Auto Search</h1>
      <p>This is the Auto Search page.</p>
      <div>
      <input type="text" 
      placeholder="Search..." 
      className='search-input'  
      value={input} 
      onChange={(e)=>setInput(e.target.value)}
      onFocus={() => setShowResults(true)}
      onBlur={()=>setShowResults(false)}/>
      </div>
      {
        showResults && (
          <div className='results-container'>
            {results.map((item) => (
              <div key={item.id} className='results'>
              <span>{item.name}</span>
              </div>
            ))}
          </div>
        )
      }
      
    </div>
  );

  }
  