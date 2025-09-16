import ReactDOM from "react-dom/client";
import { AppRouterProvider } from "./AppRoutes";
import ErrorBoundary from "./Components/ErrorBoundary";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./Theme";
import { applyGlobalStyles } from "./Theme/globalStyles";

applyGlobalStyles();

const App: React.FC = () => (
  <ErrorBoundary>
    <AppRouterProvider />
  </ErrorBoundary>
);

const root = ReactDOM.createRoot(document.getElementById("app") as HTMLElement);

root.render(
  <ThemeProvider theme={theme}>
    <App />
  </ThemeProvider>,
);

export default App;
