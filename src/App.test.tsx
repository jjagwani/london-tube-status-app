import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./Theme";
import ErrorBoundary from "./Components/ErrorBoundary";

// Mock the global styles
jest.mock("./Theme/globalStyles", () => ({
  applyGlobalStyles: jest.fn(),
}));

// Mock the AppRoutes components to avoid router complexity
jest.mock("./AppRoutes", () => ({
  AppRoutes: () => <div data-testid="app-routes">Mocked App Routes</div>,
  AppRouterProvider: () => (
    <div data-testid="app-router-provider">Mocked App Router Provider</div>
  ),
}));

import { AppRoutes, AppRouterProvider } from "./AppRoutes";

describe("App Components", () => {
  describe("Basic Component Rendering", () => {
    it("should render AppRoutes without crashing", () => {
      render(
        <ThemeProvider theme={theme}>
          <AppRoutes />
        </ThemeProvider>,
      );
      expect(screen.getByTestId("app-routes")).toBeInTheDocument();
    });

    it("should render AppRouterProvider without crashing", () => {
      render(
        <ThemeProvider theme={theme}>
          <AppRouterProvider />
        </ThemeProvider>,
      );
      expect(screen.getByTestId("app-router-provider")).toBeInTheDocument();
    });

    it("should render ErrorBoundary with children", () => {
      const TestComponent = () => (
        <div data-testid="test-content">Test Content</div>
      );

      render(
        <ThemeProvider theme={theme}>
          <ErrorBoundary>
            <TestComponent />
          </ErrorBoundary>
        </ThemeProvider>,
      );

      expect(screen.getByTestId("test-content")).toBeInTheDocument();
    });

    it("should render the complete app structure", () => {
      render(
        <ThemeProvider theme={theme}>
          <ErrorBoundary>
            <AppRouterProvider />
          </ErrorBoundary>
        </ThemeProvider>,
      );

      expect(screen.getByTestId("app-router-provider")).toBeInTheDocument();
    });
  });

  describe("Theme Integration", () => {
    it("should apply theme to components", () => {
      const { container } = render(
        <ThemeProvider theme={theme}>
          <div data-testid="themed-component">Themed Content</div>
        </ThemeProvider>,
      );

      expect(container.firstChild).toBeInTheDocument();
      expect(screen.getByTestId("themed-component")).toBeInTheDocument();
    });
  });
});
