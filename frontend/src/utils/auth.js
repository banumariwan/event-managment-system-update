export const isAuthenticated = () => {
  const token = localStorage.getItem("access");
  return !!token;
};

export const logout = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  window.location.href = "/login";
};
