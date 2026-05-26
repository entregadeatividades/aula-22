import { NavLink, Outlet } from "react-router-dom";

export function Layout() {
  return (
    <div>
      <nav
        style={{
          display: "flex",
          gap: "16px",
          justifyContent: "center",
          padding: "16px",
          borderBottom: "1px solid #ccc",
          marginBottom: "24px",
        }}
      >
        <NavLink to="/">Início</NavLink>
        <NavLink to="/cadastro">Cadastro</NavLink>
        <NavLink to="/alunos">Listagem</NavLink>
      </nav>

      <main style={{ padding: "0 20px" }}>
        <Outlet />
      </main>
    </div>
  );
}
