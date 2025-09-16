import React from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  LineBrick,
  LineHeader,
  LineName,
  LineStatus,
  StyledAccordion,
  StyledAccordionDetails,
  GoodServiceIcon,
  WarningServiceIcon,
} from "./styles";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { IStatusBrickProps } from "../../Interfaces";
import { AccordionSummary } from "@mui/material";
import theme from "../../Theme";

const StatusBrick: React.FC<IStatusBrickProps> = ({
  name,
  color,
  status,
  details,
}) => {
  const isGoodService = status.toLowerCase() === "good service";
  const [expanded, setExpanded] = React.useState(false);

  const handleChange = (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setExpanded(!expanded);
    }
  };

  return (
    <LineBrick
      bgColor={color || theme.palette.tfl.default!}
      aria-label={`${name} line status`}
    >
      <StyledAccordion
        expanded={expanded}
        onChange={handleChange}
        aria-label={`${name} line details`}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon aria-label="expand details" />}
          aria-controls="panel-content"
          id="panel-header"
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          <LineHeader>
            <LineName variant="h6" aria-label={`${name} line`}>
              {name}
            </LineName>
            <Box sx={{ flex: 1 }} />
            <Box display="flex" alignItems="center" gap={1}>
              {isGoodService ? (
                <GoodServiceIcon aria-label="good service" />
              ) : (
                <WarningServiceIcon aria-label="service disruption" />
              )}
              <LineStatus variant="body2" aria-label={`status: ${status}`}>
                {status}
              </LineStatus>
            </Box>
          </LineHeader>
        </AccordionSummary>
        <StyledAccordionDetails>
          <Typography aria-label="status details">{details}</Typography>
        </StyledAccordionDetails>
      </StyledAccordion>
    </LineBrick>
  );
};

export default StatusBrick;
