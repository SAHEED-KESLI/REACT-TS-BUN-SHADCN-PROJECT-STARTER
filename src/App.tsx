import { useState } from "react";
import "./index.css";
import { Button } from "@/components/ui/button";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="container flex flex-col items-center justify-center">
        <Button
          className="btn btn-primary"
          onClick={() => setCount((count) => count + 1)}
        >
          up
        </Button>

        <p className="m-2.5">{count}</p>

        <Button className="" onClick={() => setCount((count) => count - 1)}>
          Down
        </Button>

        <input className="input" placeholder="Type here" />
      </div>
    </>
  );
}

export default App;
