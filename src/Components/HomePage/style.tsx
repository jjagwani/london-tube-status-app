import { styled } from "@mui/material/styles";
import { Box, Typography } from "@mui/material";

export const HomePageContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(2),
  maxWidth: "100%",
  [theme.breakpoints.down("sm")]: {
    paddingRight: theme.spacing(2),
  },
  [theme.breakpoints.up("md")]: {
    paddingRight: theme.spacing(0.3),
  },
}));

export const HomePageTitle = styled(Typography)(({ theme }) => ({
  paddingBottom: theme.spacing(2),
}));
