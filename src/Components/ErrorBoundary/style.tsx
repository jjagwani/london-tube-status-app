import { SxProps, Theme } from "@mui/material";
import theme from "../../Theme";

export const errorBoundaryBox: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "40vh",
  bgcolor: "background.paper",
  color: "error.main",
  p: theme.spacing(0.5),
  borderRadius: theme.spacing(0.25),
  boxShadow: theme.spacing(0.25),
};

export const errorTitle: SxProps<Theme> = {
  fontWeight: "bold",
  fontSize: "1.5rem",
  marginBottom: theme.spacing(0.25),
};

export const errorMessage: SxProps<Theme> = {
  fontSize: theme.spacing(2),
  marginBottom: theme.spacing(2),
};
