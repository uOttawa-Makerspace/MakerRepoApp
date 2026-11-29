import React from "react";
import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import { CalendarMonth, RefreshOutlined } from "@mui/icons-material";

interface ShiftsHeaderProps {
  loading: boolean;
  isMobile: boolean;
  onRefresh: () => void;
}

const ShiftsHeader = React.memo(
  ({ loading, isMobile, onRefresh }: ShiftsHeaderProps) => {
    const theme = useTheme();
    const isMdDown = useMediaQuery(theme.breakpoints.down("md"));

    return (
      <Box className="shifts-header" sx={{ mb: { xs: 2, md: 3 } }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 1, md: 1.5 },
              flex: 1,
              minWidth: 0,
            }}
          >
            <CalendarMonth
              sx={{ fontSize: "1.75rem", color: "primary.main", flexShrink: 0 }}
            />
            <Typography
              variant={isMdDown ? "h6" : "h5"}
              component="h2"
              sx={{ fontWeight: 600 }}
            >
              My Shifts
            </Typography>
          </Box>
          <button
            className="refresh-btn"
            onClick={onRefresh}
            disabled={loading}
            aria-label="Refresh shifts"
          >
            <RefreshOutlined className={loading ? "rotating" : ""} />
            {!isMobile && <span>Refresh</span>}
          </button>
        </Box>
      </Box>
    );
  }
);

ShiftsHeader.displayName = "ShiftsHeader";

export default ShiftsHeader;
