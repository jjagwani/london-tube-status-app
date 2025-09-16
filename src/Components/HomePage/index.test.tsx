import React from "react";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@mui/material/styles";
import HomePage from "./index";
import theme from "../../Theme";

// Mock the LineStatusList component
jest.mock("../LineStatusList", () => {
  return function MockLineStatusList() {
    return <div data-testid="line-status-list">Mocked Line Status List</div>;
  };
});

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>);
};

describe("HomePage", () => {
  it("should render without crashing", () => {
    renderWithTheme(<HomePage />);
  });

  it("should display the page title", () => {
    renderWithTheme(<HomePage />);
    expect(screen.getByText("London Tube Status App")).toBeInTheDocument();
  });

  it("should render the LineStatusList component", () => {
    renderWithTheme(<HomePage />);
    expect(screen.getByTestId("line-status-list")).toBeInTheDocument();
  });

  it("should have the correct title variant", () => {
    renderWithTheme(<HomePage />);
    const title = screen.getByText("London Tube Status App");
    expect(title.tagName).toBe("H3");
  });
});
