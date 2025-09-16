import { styled } from "@mui/material/styles";
import { Accordion, AccordionDetails, Box, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import { ILineBrickProps } from "../../Interfaces";

export const LineBrick = styled(Box)<ILineBrickProps>(({ theme, bgColor }) => ({
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  boxShadow: theme.shadows[2],
  borderRadius: theme.shape.borderRadius,
  minHeight: "fit-content",
  position: "relative",
  backgroundColor: bgColor,
  "&:focus-within": {
    boxShadow: `${theme.shadows[2]}, 0 0 0 1px black`,
    outline: "none",
  },
}));

export const LineHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  width: "100%",
  background: "transparent",
  gap: theme.spacing(1),
}));

export const LineName = styled(Typography)(() => ({
  fontWeight: "bold",
}));

export const LineStatus = styled(Typography)(() => ({
  fontStyle: "italic",
}));

export const StyledAccordionDetails = styled(AccordionDetails)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
  boxSizing: "border-box",
  padding: theme.spacing(2),
}));

export const StyledAccordion = styled(Accordion)(({ theme }) => ({
  width: "100%",
  marginLeft: `${theme.spacing(1)} !important`,
  borderRadius: "0 !important",
  "&.MuiAccordion-root": {
    minHeight: "auto",
  },
  "& .MuiAccordionSummary-root": {
    "&:focus": {
      backgroundColor: "transparent",
      outline: "none",
    },
  },
}));

export const GoodServiceIcon = styled(CheckCircleIcon)(() => ({
  color: "green",
}));

export const WarningServiceIcon = styled(WarningIcon)(() => ({
  color: "goldenrod",
}));
