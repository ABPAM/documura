import "./App.css";
import HeaderComponent from "./components/Header";
import NavigationComponent from "./components/Navigation";

function App() {
  return (
    <div
      id="app-container"
      className="h-full w-full flex flex-col overflow-auto bg-white"
    >
      {HeaderComponent()}
      <div className="flex flex-1 overflow-hidden">
        {NavigationComponent()}
        {/* ActualPage() <main> */}
      </div>
    </div>
  );
}

export default App;
