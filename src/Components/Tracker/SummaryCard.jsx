import { Box, Card, CardContent, Typography } from "@mui/material";
import {
  TrendingUpOutlined,
  TrendingDownOutlined,
  AccountBalanceWalletOutlined,
  CodeOutlined,
} from "@mui/icons-material";

const SummaryCard = ({ title, amount, iconName, bgClor }) => {
  const iconMap = {
    TrendingUp: <TrendingUpOutlined />,
    TrendingDown: <TrendingDownOutlined />,
    CodeOutlined: <CodeOutlined />,
    Wallet: <AccountBalanceWalletOutlined />,
  };

  const icon = iconMap[iconName] || null;

  return (
    <Card elevation={1} sx={{ borderRadius: 2 }}>
      <CardContent>
        <Box display="flex" alignItems="center" gap={2}>
          <Box
            sx={{
              background: bgClor,
              borderRadius: "4px",
              width: 40,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFF",
              fontSize: 20,
              boxShadow:
                "rgba(43, 88, 118, 0.25) 0px 1px 4px, rgba(78, 67, 118, 0.35) 0px 3px 12px 2px",
            }}
          >
            {icon}
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary">
              {title}
            </Typography>
            <Typography variant="h6" fontWeight="bold">
            ₹{amount}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default SummaryCard;
