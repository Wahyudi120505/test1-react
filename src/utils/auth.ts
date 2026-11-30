export interface StoredUser {
  role?: string;
  email?: string;
  name?: string;
}

export const getUser = (): StoredUser => {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    return {};
  }
};

export const isAdmin = () => getUser().role === "ADMIN";
