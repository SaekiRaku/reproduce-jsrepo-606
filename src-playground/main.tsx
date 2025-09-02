import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { aliasAdd } from "@/alias-utils/add";

function App() {
  const [result, setResult] = useState(0);

  return (
    <div>
      <h1>{result}</h1>
      <button
        onClick={() => {
          setResult(aliasAdd(Math.random(), Math.random()));
        }}
      >
        AliasAdd
      </button>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
