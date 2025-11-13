import React, { useState, useEffect } from "react";

function UseEffectForTitle() {
  const [count, setCount] = useState(0);

  // Show alert ONLY when the component is mounted
  useEffect(() => {
    alert("Component is mounted");
  }, []); // empty dependency array → runs only once
  // Update document title whenever count changes
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]); // runs every time count changes

  return (
    <div className="container">
      <button onClick={() => setCount(count => count + 1)}>
        Increase Count
      </button>

      <h2>Count: {count}</h2>
    </div>
  );
}

export default UseEffectForTitle;
