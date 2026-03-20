import InicioRB from "./componentesEstilosBootstrap/InicioRB"
import Inicio from "./componentesEstilosBootstrap/Inicio";
import Card from './componentesEstilosBootstrap/Card';
import CardRB from "./componentesEstilosBootstrap/CardRB";
import Navbar from './componentesEstilosBootstrap/Navbar';
import MenuVertical from "./componentesEstilosBootstrap/MenuVertical";

function App() {
  return (
    <div className="min-vh-100 d-flex flex-column">
      
      {/* 1. Navbar arriba */}
      <Navbar></Navbar>
      
      <div className="d-center">
        {/* 2. Menú a la izquierda */}
        <MenuVertical></MenuVertical>

        {/* 3. Contenedor del contenido (Inicio y Cards) a la derecha */}
        <div className="flex-grow-1" style={{ marginLeft: "210px", padding: "20px" }}>
          <Inicio></Inicio>
          
          <div className="d-flex justify-content-center align-items-center gap-5 my-4 w-100">             
            <Card></Card>
            <CardRB></CardRB>
          </div>

          <InicioRB></InicioRB>
        </div>
      </div>
      
    </div>
  );
}

export default App;