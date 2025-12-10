// types/user.ts

export type User = {
  id: string;
  name: string;
  email: string;
  // You can add more user properties here later (e.g., subscription tier)
};

// Define the shape of the object returned by the useAuth hook
export type AuthContextType = {
  user: User | null; // The user can be a User object OR null (logged out)
  isLoading: boolean;
  logout: () => void;
};