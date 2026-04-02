import { Avatar, Box, Paper, Typography } from "@mui/material";
import React from "react";

export const PageHeader = ({
  children,
  childrenLabel,
  title = "Page Title",
  icon: IconComponent,
  iconColor = "primary",
}) => {
  return (
    <Box
      component={Paper}
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      sx={{
        m: "-20px",
        padding: "20px 25px",
        background: "rgba(255,255,255,0.5)",
      }}
    >
      <Box display="flex" alignItems="center" gap={2}>
        {IconComponent && (
          <Avatar
            component={Paper}
            variant="rounded"
            sx={{
              width: 50,
              height: 50,
              background: "#fff",
            }}
          >
            <IconComponent fontSize="large" color={iconColor} />
          </Avatar>
        )}
        <Typography variant="h2" color="dark.main">
          {title}
        </Typography>
      </Box>

      <Box>
        <Typography
          sx={{
            fontWeight: 700,
          }}
          component="span"
        >
          {childrenLabel}
        </Typography>
        {children}
      </Box>
    </Box>
  );
};
