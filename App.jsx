import Welcome from "./assets/components/welcome";
import Parent from "./assets/components/Parent";
function App() {
  return (
    <div className="App">
      <h1>Welcome to Component Demo</h1>
      <Welcome name="Functional Component" />
      <br></br>
      <Parent name="ABC" course="React Js" />
      <Parent name="DEF" course="FEDF" />
      <p><i>This is react class component demo</i></p>
    </div>
  );
}
export default App;