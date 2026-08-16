import { Calculator } from "./components/layout/index";

function App() {
  return (
    <div className="w-screen h-screen flex flex-col items-center">
      <div className="flex items-center">
        <div>
          <h1 className="text-[5rem] font-bold cursor-default text-[#454545]">
            Calculator
          </h1>
        </div>
        <div>
          <i className="bi bi-list text-[3.5rem] cursor-pointer "></i>
        </div>
      </div>
      <Calculator />
    </div>
  );
}

export default App;
