import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Cadastro } from "./pages/Cadastro";
import { Listagem } from "./pages/Listagem";
import { DetalheAluno } from "./pages/DetalheAluno";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/alunos" element={<Listagem />} />
        <Route path="/alunos/:id" element={<DetalheAluno />} />
      </Route>
    </Routes>
  );
}

export default App;
