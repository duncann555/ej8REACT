import Titulo from "./components/Titulo";
import Formulario from "./components/Formulario";

const App = () => {
  return (
    <div className="min-vh-100">
      <Titulo texto="Formulario" />
      <div className="container mt-4">
        <Formulario />
      </div>
    </div>
  );
};

export default App;
