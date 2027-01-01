import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CssBaseline from "@mui/material/CssBaseline";
import Header from "./components/SiteHeader";
import StartPage from "./pages/startPage";
import LoginPage from "./pages/loginPage";
import SignupPage from "./pages/signupPage";
import AuthContextProvider from "./contexts/authContext";
import PrescriptionsPage from "./pages/prescriptionsPage";
import ProtectedRoutes from "./protectedRoutes";
import AddPrescriptionPage from "./pages/addPrescriptionPage";

// holds the cache of everything fetched with useQuery
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 360000, // use cached data for 6 minutes before fetching again
      refetchOnWindowFocus: false,
      retry: false
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthContextProvider>
          <CssBaseline />
          <Header />
          <Routes>
            <Route path="/" element={<StartPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route element={<ProtectedRoutes />}>
            <Route path="/prescriptions" element={<PrescriptionsPage />} />
            </Route>
            <Route path="/prescriptions/add" element={<AddPrescriptionPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </AuthContextProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;