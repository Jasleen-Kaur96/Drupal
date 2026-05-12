export function useAuth() {
  const getUser = () => {
    if (typeof window === "undefined") return null;

    const user = localStorage.getItem("user");
    const token = localStorage.getItem("auth_token");
    const email = localStorage.getItem("email");
    return user ? {user,token,email} : null;
  };

  const isLoggedIn = () => !!getUser()?.token;

  return { getUser, isLoggedIn };
}