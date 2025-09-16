import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider } from "@mui/material/styles";
import StatusBrick from "./index";
import theme from "../../Theme";

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>);
};

describe("StatusBrick Component", () => {
  const defaultProps = {
    name: "Central Line",
    color: theme.palette.tfl.central,
    status: "Good Service",
    details: "Central Line: Good Service",
  };

  describe("Core Functionality", () => {
    it("should display line name and status information", () => {
      renderWithTheme(<StatusBrick {...defaultProps} />);

      expect(screen.getByText("Central Line")).toBeInTheDocument();
      expect(screen.getByText("Good Service")).toBeInTheDocument();
    });

    it("should show success indicator for good service status", () => {
      renderWithTheme(<StatusBrick {...defaultProps} />);

      expect(screen.getByTestId("CheckCircleIcon")).toBeInTheDocument();
      expect(screen.queryByTestId("WarningIcon")).not.toBeInTheDocument();
    });

    it("should show warning indicator for disrupted service", () => {
      const disruptedProps = { ...defaultProps, status: "Minor Delays" };
      renderWithTheme(<StatusBrick {...disruptedProps} />);

      expect(screen.getByTestId("WarningIcon")).toBeInTheDocument();
      expect(screen.queryByTestId("CheckCircleIcon")).not.toBeInTheDocument();
    });
  });

  describe("Accordion Behavior", () => {
    it("should hide details initially and show them when expanded", () => {
      renderWithTheme(<StatusBrick {...defaultProps} />);

      expect(
        screen.queryByText("Central Line: Good Service"),
      ).not.toBeVisible();

      fireEvent.click(screen.getByRole("button"));
      expect(screen.getByText("Central Line: Good Service")).toBeVisible();
    });

    it("should toggle expansion state on repeated clicks", () => {
      renderWithTheme(<StatusBrick {...defaultProps} />);

      const button = screen.getByRole("button");

      expect(button).toHaveAttribute("aria-expanded", "false");

      fireEvent.click(button);
      expect(button).toHaveAttribute("aria-expanded", "true");

      fireEvent.click(button);
      expect(button).toHaveAttribute("aria-expanded", "false");
    });
  });

  describe("Status Detection Logic", () => {
    it("should correctly identify good service regardless of case", () => {
      const testCases = [
        "Good Service",
        "GOOD SERVICE",
        "good service",
        "Good service",
      ];

      testCases.forEach((status) => {
        const { unmount } = renderWithTheme(
          <StatusBrick {...defaultProps} status={status} />,
        );

        // Must always show success indicator for any case variation of "good service"
        expect(screen.getByTestId("CheckCircleIcon")).toBeInTheDocument();
        expect(screen.queryByTestId("WarningIcon")).not.toBeInTheDocument();

        unmount();
      });
    });

    it("should treat any non-good service status as disrupted", () => {
      const disruptedStatuses = [
        "Minor Delays",
        "Severe Delays",
        "Part Suspended",
        "Planned Closure",
      ];

      disruptedStatuses.forEach((status) => {
        const { unmount } = renderWithTheme(
          <StatusBrick {...defaultProps} status={status} />,
        );

        expect(screen.getByTestId("WarningIcon")).toBeInTheDocument();
        expect(screen.queryByTestId("CheckCircleIcon")).not.toBeInTheDocument();

        unmount();
      });
    });
  });

  describe("Props Integration", () => {
    it("should handle missing optional props gracefully", () => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { color, ...requiredProps } = defaultProps;

      expect(() =>
        renderWithTheme(<StatusBrick {...requiredProps} />),
      ).not.toThrow();
      expect(screen.getByText("Central Line")).toBeInTheDocument();
    });

    it("should display custom details in expanded state", () => {
      const customDetails = "Custom disruption message for testing";
      const propsWithCustomDetails = {
        ...defaultProps,
        details: customDetails,
      };

      renderWithTheme(<StatusBrick {...propsWithCustomDetails} />);

      fireEvent.click(screen.getByRole("button"));
      expect(screen.getByText(customDetails)).toBeVisible();
    });
  });
});
