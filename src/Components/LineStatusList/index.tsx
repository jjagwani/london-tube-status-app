import React, { useEffect, useState } from "react";
import { useTheme } from "@mui/material/styles";
import { CircularProgress } from "@mui/material";
import StatusBrick from "../StatusBrick";
import { createApiClient } from "../../API/AxiosClient";
import { ILineStatus } from "../../Interfaces";
import { sortLineStatus, splitIntoColumns } from "../../Utils";
import {
  ColumnContainer,
  ResponsiveColumns,
  CenteredContainer,
  SmallScreenContainer,
  LargeScreenContainer,
} from "./styles";

const LineStatusList: React.FC = () => {
  const theme = useTheme();
  const [lines, setLines] = useState<ILineStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      const api = createApiClient("/api");
      try {
        const res = await api.get<ILineStatus[]>("/Line/Mode/Tube/Status");
        // Sort to bring lines with issues to the top
        const sorted = sortLineStatus(res.data);
        setLines(sorted);
      } catch {
        setError("Failed to fetch tube status");
      } finally {
        setLoading(false);
      }
    };
    fetchStatus();
  }, []);

  if (loading)
    return (
      <CenteredContainer aria-label="loading">
        <CircularProgress aria-label="loading indicator" />
      </CenteredContainer>
    );

  if (error)
    return (
      <CenteredContainer aria-label="error message">{error}</CenteredContainer>
    );

  // Split the list in 2 columns for larger screens like desktop/laptop etc.
  const [column1, column2] = splitIntoColumns(lines);

  const renderStatusBricks = (columnLines: ILineStatus[]) => {
    return columnLines.map((line) => {
      const statusObj = line.lineStatuses[0];
      const status = statusObj?.statusSeverityDescription || "Unknown";
      const details = statusObj?.reason || `${line.name} Line: Good Service`;

      const color =
        theme.palette.tfl[line.id as keyof typeof theme.palette.tfl];
      return (
        <StatusBrick
          key={line.id}
          name={line.name}
          color={color}
          status={status}
          details={details}
        />
      );
    });
  };

  return (
    <ResponsiveColumns aria-label="tube lines status">
      <SmallScreenContainer aria-label="mobile view">
        {renderStatusBricks(lines)}
      </SmallScreenContainer>
      <LargeScreenContainer aria-label="desktop view">
        <ColumnContainer aria-label="first column">
          {renderStatusBricks(column1)}
        </ColumnContainer>
        <ColumnContainer aria-label="second column">
          {renderStatusBricks(column2)}
        </ColumnContainer>
      </LargeScreenContainer>
    </ResponsiveColumns>
  );
};

export default LineStatusList;
