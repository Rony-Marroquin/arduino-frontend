import { useEffect, useState } from "react";

function App() {
  const [distancia, setDistancia] = useState(0);
  const API_URL = "https://TU_BACKEND_PUBLICO";

  // Conectar SSE
  useEffect(() => {
    const evento = new EventSource(`${API_URL}/distancia-stream`);
    evento.onmessage = (e) => {
      const data = JSON.parse(e.data);
      setDistancia(data.distancia);
    };
    return () => evento.close();
  }, []);

  // Enviar comando al backend
  const enviarComando = async (comando) => {
    try {
      await fetch(`${API_URL}/motor/${comando}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Distancia: {distancia} cm</h1>
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => enviarComando("derecha")}>Derecha</button>
        <button onClick={() => enviarComando("izquierda")}>Izquierda</button>
        <button onClick={() => enviarComando("detener")}>Detener</button>
        <button onClick={() => enviarComando("auto")}>Automático</button>
      </div>
    </div>
  );
}

export default App;
