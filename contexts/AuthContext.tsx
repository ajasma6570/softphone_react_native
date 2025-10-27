import { AuthContextType, AuthState, Credentials } from "@/types/auth";
import {
  getCredentials,
  removeCredentials,
  saveCredentials,
  simulateApiDelay,
} from "@/utils";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useReducer,
} from "react";

// Initial state
const initialState: AuthState = {
  isAuthenticated: false,
  isLoading: false,
  credentials: null,
  error: null,
};

// Action types
type AuthAction =
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS"; payload: Credentials }
  | { type: "LOGIN_FAILURE"; payload: string }
  | { type: "LOGOUT" }
  | { type: "RESTORE_SESSION"; payload: Credentials }
  | { type: "CLEAR_ERROR" }
  | { type: "SET_LOADING"; payload: boolean };

// Reducer
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "LOGIN_START":
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case "LOGIN_SUCCESS":
      return {
        ...state,
        isAuthenticated: true,
        isLoading: false,
        credentials: action.payload,
        error: null,
      };
    case "LOGIN_FAILURE":
      return {
        ...state,
        isAuthenticated: false,
        isLoading: false,
        credentials: null,
        error: action.payload,
      };
    case "LOGOUT":
      return {
        ...state,
        isAuthenticated: false,
        isLoading: false,
        credentials: null,
        error: null,
      };
    case "RESTORE_SESSION":
      return {
        ...state,
        isAuthenticated: true,
        isLoading: false,
        credentials: action.payload,
        error: null,
      };
    case "CLEAR_ERROR":
      return {
        ...state,
        error: null,
      };
    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.payload,
      };
    default:
      return state;
  }
};

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider props
interface AuthProviderProps {
  children: ReactNode;
}

/**
 * AuthProvider component that manages authentication state
 * @param children - Child components
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  /**
   * Simulates login API call and saves credentials
   * @param credentials - User credentials
   * @returns Promise<boolean> - Success status
   */
  const login = async (credentials: Credentials): Promise<boolean> => {
    dispatch({ type: "LOGIN_START" });

    try {
      // Simulate API call
      await simulateApiDelay(1500);

      // For demo purposes, we'll accept any credentials
      // In a real app, you'd make an actual API call here
      const success = Math.random() > 0.2; // 80% success rate for demo

      if (success) {
        await saveCredentials(credentials);
        dispatch({ type: "LOGIN_SUCCESS", payload: credentials });
        return true;
      } else {
        dispatch({
          type: "LOGIN_FAILURE",
          payload: "Invalid credentials or server unavailable",
        });
        return false;
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Network error occurred";
      dispatch({ type: "LOGIN_FAILURE", payload: errorMessage });
      return false;
    }
  };

  /**
   * Logs out the user and clears stored credentials
   */
  const logout = async (): Promise<void> => {
    try {
      await removeCredentials();
      dispatch({ type: "LOGOUT" });
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  /**
   * Restores user session from stored credentials
   */
  const restoreSession = async (): Promise<void> => {
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const storedCredentials = await getCredentials();
      if (storedCredentials) {
        dispatch({ type: "RESTORE_SESSION", payload: storedCredentials });
      }
    } catch (error) {
      console.error("Session restoration error:", error);
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  /**
   * Clears any authentication errors
   */
  const clearError = (): void => {
    dispatch({ type: "CLEAR_ERROR" });
  };

  // Restore session on app start
  useEffect(() => {
    restoreSession();
  }, []);

  const contextValue: AuthContextType = {
    ...state,
    login,
    logout,
    restoreSession,
    clearError,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

/**
 * Hook to access authentication context
 * @returns AuthContextType
 * @throws Error if used outside AuthProvider
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
