import type { Plant } from "@plant-tracker/shared";

function App() {
  const plants: Plant[] = [];

  return (
    <main>
      <h1>Plant Tracker</h1>
      <p>
        Tracking {plants.length} plant{plants.length !== 1 ? "s" : ""}.
      </p>
    </main>
  );
}

export default App;
