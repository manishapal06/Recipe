import React, { useEffect, useState } from "react";

function DataPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((posts) => {
        setData(posts.map((post) => post.title));
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Fetched Titles:</h2>
      <ul>
        {data.map((title, index) => (
          <li key={index}>{title}</li>
        ))}
      </ul>
    </div>
  );
}

export default DataPage;
