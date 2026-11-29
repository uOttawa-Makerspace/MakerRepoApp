import React from "react";
import { Typography } from "@mui/material";
import { CalendarMonth, RefreshOutlined } from "@mui/icons-material";

interface ShiftsHeaderProps {
  loading: boolean;
  isMobile: boolean;
  onRefresh: () => void;
}

const ShiftsHeader = React.memo(
  ({ loading, isMobile, onRefresh }: ShiftsHeaderProps) => (
    <div className="shifts-header">
      <div className="header-content">
        <div className="header-title">
          <CalendarMonth className="title-icon" />
          <Typography
            variant={isMobile ? "h6" : "h5"}
            component="h2"
            sx={{ fontWeight: 600 }}
          >
            My Shifts
          </Typography>
        </div>
        <button
          className="refresh-btn"
          onClick={onRefresh}
          disabled={loading}
          aria-label="Refresh shifts"
        >
          <RefreshOutlined className={loading ? "rotating" : ""} />
          {!isMobile && <span>Refresh</span>}
        </button>
      </div>
    </div>
  )
);

ShiftsHeader.displayName = "ShiftsHeader";

export default ShiftsHeader;