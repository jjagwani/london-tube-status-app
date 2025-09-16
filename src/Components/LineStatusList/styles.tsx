import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";

export const ResponsiveColumns = styled(Box)(() => ({
  width: "100%",
}));

export const ColumnContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  flex: "1 1 50%",
}));

export const CenteredContainer = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "50vh",
  textAlign: "center",
});

export const SmallScreenContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
}));

export const LargeScreenContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  width: "100%",
  gap: theme.spacing(2),
  alignItems: "flex-start",
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));
