import { Component, ErrorInfo } from "react";
import { Box, Typography } from "@mui/material";
import { errorBoundaryBox, errorTitle, errorMessage } from "./style";
import { IErrorBoundaryProps, IErrorBoundaryState } from "../../Interfaces";

export class ErrorBoundary extends Component<
  IErrorBoundaryProps,
  IErrorBoundaryState
> {
  constructor(props: IErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: undefined };
  }

  static getDerivedStateFromError(error: Error): IErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <Box sx={errorBoundaryBox} aria-label="error container">
            <Typography sx={errorTitle} aria-label="error title">
              Something went wrong.
            </Typography>
            <Typography sx={errorMessage} aria-label="error details">
              {this.state.error?.message}
            </Typography>
          </Box>
        )
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
