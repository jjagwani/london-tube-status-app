import { ReactNode } from "react";

export interface IErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export interface IErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export interface IStatusBrickProps {
  name: string;
  color?: string;
  status: string;
  details: string;
}

export interface ILineBrickProps {
  bgColor: string;
}

export interface ILineStatus {
  id: string;
  name: string;
  lineStatuses: Array<{
    statusSeverityDescription: string;
    reason?: string;
  }>;
}
