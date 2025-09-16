import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { ThemeProvider } from "@mui/material/styles";
import LineStatusList from "./index";
import theme from "../../Theme";
import { createApiClient } from "../../API/AxiosClient";
import { ILineStatus } from "../../Interfaces";
import { sortLineStatus } from "../../Utils";

// Mock the API client
jest.mock("../../API/AxiosClient");
const mockCreateApiClient = createApiClient as jest.MockedFunction<
  typeof createApiClient
>;

// Mock the utils functions
jest.mock("../../Utils", () => ({
  sortLineStatus: jest.fn((lines) => lines),
  splitIntoColumns: jest.fn((lines) => [
    lines.slice(0, Math.ceil(lines.length / 2)),
    lines.slice(Math.ceil(lines.length / 2)),
  ]),
}));

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>);
};

const mockLineData: ILineStatus[] = [
  {
    id: "central",
    name: "Central",
    lineStatuses: [
      {
        statusSeverityDescription: "Good Service",
      },
    ],
  },
  {
    id: "piccadilly",
    name: "Piccadilly",
    lineStatuses: [
      {
        statusSeverityDescription: "Minor Delays",
        reason: "Signal failure at Kings Cross",
      },
    ],
  },
  {
    id: "northern",
    name: "Northern",
    lineStatuses: [
      {
        statusSeverityDescription: "Severe Delays",
        reason: "Customer incident at London Bridge",
      },
    ],
  },
];

describe("LineStatusList Component", () => {
  let mockApi: any;

  beforeEach(() => {
    mockApi = {
      get: jest.fn(),
    };
    mockCreateApiClient.mockReturnValue(mockApi);
    jest.clearAllMocks();
  });

  it("should show loading spinner and make API call on mount", () => {
    mockApi.get.mockImplementation(() => new Promise(() => {}));

    renderWithTheme(<LineStatusList />);

    expect(screen.getByRole("progressbar")).toBeInTheDocument();
    expect(mockCreateApiClient).toHaveBeenCalledWith("/api");
    expect(mockApi.get).toHaveBeenCalledWith("/Line/Mode/Tube/Status");
  });

  it("should display error message when API call fails", async () => {
    mockApi.get.mockRejectedValue(new Error("Network error"));

    renderWithTheme(<LineStatusList />);

    await waitFor(() => {
      expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    });
    expect(screen.getByText("Failed to fetch tube status")).toBeInTheDocument();
  });

  it("should render tube lines with correct statuses when API succeeds", async () => {
    mockApi.get.mockResolvedValue({ data: mockLineData });

    renderWithTheme(<LineStatusList />);

    await waitFor(() => {
      expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    });

    // Check lines are rendered (twice due to responsive layout)
    expect(screen.getAllByText("Central")).toHaveLength(2);
    expect(screen.getAllByText("Good Service")).toHaveLength(2);
    expect(screen.getAllByText("Minor Delays")).toHaveLength(2);
    expect(screen.getAllByText("Severe Delays")).toHaveLength(2);

    // Check utility functions are called
    expect(sortLineStatus).toHaveBeenCalledWith(mockLineData);
  });

  it("should handle disruption details correctly", async () => {
    const disruptionData = [
      {
        id: "piccadilly",
        name: "Piccadilly",
        lineStatuses: [
          {
            statusSeverityDescription: "Minor Delays",
            reason: "Signal failure at Kings Cross",
          },
        ],
      },
    ];
    mockApi.get.mockResolvedValue({ data: disruptionData });

    renderWithTheme(<LineStatusList />);

    await waitFor(() => {
      expect(screen.getAllByText("Signal failure at Kings Cross")).toHaveLength(
        2,
      );
    });
  });

  it("should handle unknown status gracefully", async () => {
    const unknownStatusData = [
      {
        id: "test",
        name: "Test Line",
        lineStatuses: [], // Empty status
      },
    ];
    mockApi.get.mockResolvedValue({ data: unknownStatusData });

    renderWithTheme(<LineStatusList />);

    await waitFor(() => {
      expect(screen.getAllByText("Unknown")).toHaveLength(2);
      expect(screen.getAllByText("Test Line Line: Good Service")).toHaveLength(
        2,
      );
    });
  });
});
