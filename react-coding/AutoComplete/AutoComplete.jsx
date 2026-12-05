import { useState, useEffect } from "react";
function AutoComplete() {
  // input box
  // track input state
  // call api on input change then debounce it
  // build results area
  const [inputVal, setInputVal] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  useEffect(() => {
    if (!inputVal) return;
    const url = new URL("https://dummyjson.com/products/search");
    url.searchParams.set("q", inputVal);
    url.searchParams.set("limit", 10);
    fetch(url)
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        console.log(res);
        setSearchResults(res.products);
      });
  }, [inputVal]);
  return (
    <>
      <input value={inputVal} onChange={(e) => setInputVal(e.target.value)} />
      <div>
        {searchResults.map((res) => {
          return <div key={res.id}>{res.title}</div>;
        })}
      </div>
    </>
  );
}

export default AutoComplete;
