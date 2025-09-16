import { render, screen } from "@testing-library/react";
import ErrorBoundary from "./index";
import "@testing-library/jest-dom";

const BuggyComponent = () => {
  throw new Error("Test error: Something went wrong in BuggyComponent");
};

const SuccessComponent = () => <div>Successfully rendered!</div>;

describe("ErrorBoundary", () => {
  // Mock console.error to prevent Jest from failing the test due to console errors
  // and to spy on its calls.
  let consoleErrorSpy: jest.SpyInstance;

  beforeAll(() => {
    consoleErrorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorSpy.mockClear(); // Clear any previous states
  });

  afterAll(() => {
    consoleErrorSpy.mockRestore();
  });

  it("renders children normally when no error occurs", () => {
    render(
      <ErrorBoundary>
        <SuccessComponent />
      </ErrorBoundary>,
    );

    expect(screen.getByText("Successfully rendered!")).toBeInTheDocument();
    expect(screen.queryByText("Something went wrong.")).not.toBeInTheDocument();
  });

  it("catches an error and displays the fallback UI", () => {
    render(
      <ErrorBoundary>
        <BuggyComponent />
      </ErrorBoundary>,
    );

    expect(screen.getByText("Something went wrong.")).toBeInTheDocument();
    expect(
      screen.getByText(/Test error: Something went wrong in BuggyComponent/i),
    ).toBeInTheDocument();
    expect(consoleErrorSpy).toHaveBeenCalledTimes(2);
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      "ErrorBoundary caught an error",
      expect.any(Error),
      expect.objectContaining({ componentStack: expect.any(String) }),
    );
  });

  it("calls componentDidCatch when an error occurs", () => {
    const componentDidCatchSpy = jest.spyOn(
      ErrorBoundary.prototype,
      "componentDidCatch",
    );

    render(
      <ErrorBoundary>
        <BuggyComponent />
      </ErrorBoundary>,
    );

    expect(componentDidCatchSpy).toHaveBeenCalledTimes(1);
    expect(componentDidCatchSpy).toHaveBeenCalledWith(
      expect.any(Error),
      expect.objectContaining({ componentStack: expect.any(String) }),
    );

    componentDidCatchSpy.mockRestore();
  });

  it("allows rendering a custom fallback component", () => {
    const CustomFallback = () => <div>Custom error message!</div>;
    render(
      <ErrorBoundary fallback={<CustomFallback />}>
        <BuggyComponent />
      </ErrorBoundary>,
    );

    expect(screen.getByText("Custom error message!")).toBeInTheDocument();
    expect(screen.queryByText("Something went wrong.")).not.toBeInTheDocument();
  });
});
