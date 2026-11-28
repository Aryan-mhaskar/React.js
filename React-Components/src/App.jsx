import Navbar from "./components/Navbar";
import { Card } from "./components/Cards";

const App = () => {
  return (
    <>
    <Navbar/>
    <div className="content">
    <Card/>
    <Card/>
    <Card/>
    <Card/>
    <Card/>
    </div>
    </>
  );
}
export default App