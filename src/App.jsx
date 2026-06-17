import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import ParserConsole from "./components/ParserConsole/ParserConsole";

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);

  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <ParserConsole />
  );
}

export default App;