export default function useAuth() {
  const login = async (username, password) => {
    try {
      const res = await fetch("http://tftracker.com.br:7032/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        if (res.status === 401) {
          return { success: false, message: "Usuário ou senha inválidos" };
        }
        return { success: false, message: "Erro ao realizar login" };
      }

      const data = await res.json();
      sessionStorage.setItem("token", data.token);
      return { success: true, message: `${username} logado` };
    } catch (err) {
      console.error(err);
      return { success: false, message: err.message };
    }
  };

  const logout = () => {
    sessionStorage.removeItem("token");
  };

  return { login, logout, isAuthenticated: !!sessionStorage.getItem("token") };
}
