import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  List,
  ListItem,
  Stack,
  useTheme,
  Chip,
} from "@mui/material";
import { CurrencyRupee, CalendarToday } from "@mui/icons-material";
import { RenderIcon } from "./dataUtils";

const TransactionList = ({ transactions, categories, tabValue }) => {
  const theme = useTheme();

  const filteredTransactions = transactions.filter((t) =>
    tabValue === 1
      ? t.type === "Income"
      : tabValue === 2
      ? t.type === "Expense"
      : true
  );

  const groupedTransactions = filteredTransactions.reduce(
    (groups, transaction) => {
      const date = transaction.date;
      if (!groups[date]) groups[date] = [];
      groups[date].push(transaction);
      return groups;
    },
    {}
  );

  const EmptyMessage =
    tabValue === 1
      ? "Add your first income transaction"
      : tabValue === 2
      ? "Add your first expense transaction"
      : "Add your first transaction";

  return (
    <Box
      sx={{
        borderRadius: 3,
        minHeight: 350,
        maxHeight: 350,
        overflow: "auto",
        mt: 2,
        "&::-webkit-scrollbar": { width: 8 },
        "&::-webkit-scrollbar-thumb": {
          borderRadius: 4,
        },
      }}
    >
      {filteredTransactions.length === 0 ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            p: 4,
          }}
        >
          <CurrencyRupee sx={{ fontSize: 60, color: "text.disabled" }} />
          <Typography variant="h6" color="text.secondary" sx={{ mt: 2 }}>
            No transactions found
          </Typography>
          <Typography
            variant="body2"
            color="text.disabled"
            sx={{ textAlign: "center", mt: 1 }}
          >
            {EmptyMessage}
          </Typography>
        </Box>
      ) : (
        <List sx={{ p: 0 }}>
          {Object.entries(groupedTransactions).map(([date, transactions]) => (
            <Box key={date}>
              <Box
                sx={{
                  px: 3,
                  py: 2,
                  backgroundColor: theme.palette.background.paper,
                  position: "sticky",
                  top: 0,
                  zIndex: 1,
                }}
              >
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  sx={{ display: "flex", alignItems: "center" }}
                >
                  <CalendarToday sx={{ fontSize: 16, mr: 1 }} />
                  {date}
                </Typography>
              </Box>

              {transactions.map((transaction) => {
                const category = categories.find(
                  (c) => c.id === transaction.category_id
                );
                const color = category?.color || theme.palette.text.secondary;
                const bgColor = category?.color
                  ? `${category.color}20`
                  : theme.palette.grey[200];

                return (
                  <ListItem
                    key={transaction.id}
                    sx={{
                      px: 2,
                      py: 1.5,
                      "&:hover": {
                        backgroundColor: theme.palette.action.hover,
                      },
                    }}
                  >
                    <Card
                      elevation={0}
                      sx={{
                        width: "100%",
                        borderRadius: 2,
                        border: `1px solid ${theme.palette.divider}`,
                        backgroundColor: theme.palette.background.paper,
                        transition: "transform 0.2s, box-shadow 0.2s",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          boxShadow: `0 4px 12px 0 ${
                            theme.palette.mode === "dark"
                              ? "rgba(0,0,0,0.2)"
                              : "rgba(0,0,0,0.1)"
                          }`,
                        },
                      }}
                    >
                      <CardContent sx={{ p: 2 }}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Avatar
                              sx={{
                                bgcolor: bgColor,
                                color,
                                width: 48,
                                height: 48,
                                mr: 2,
                              }}
                            >
                              <RenderIcon iconName={category?.icon} />
                            </Avatar>
                            <Stack>
                              <Typography variant="subtitle1" fontWeight={600}>
                                {transaction.description}
                              </Typography>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                {transaction.time}
                              </Typography>
                              <Chip
                                size="small"
                                label={category?.name || "Uncategorized"}
                                sx={{
                                  height: 24,
                                  mt: 0.5,
                                  backgroundColor: bgColor,
                                  color,
                                  fontWeight: 500,
                                  fontSize: "0.75rem",
                                }}
                              />
                            </Stack>
                          </Box>

                          <Typography
                            variant="h6"
                            fontWeight={700}
                            color={
                              transaction.type === "Income"
                                ? theme.palette.success.main
                                : theme.palette.error.main
                            }
                          >
                            {transaction.type === "Income" ? "+" : "-"}₹
                            {transaction.amount}
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </ListItem>
                );
              })}
            </Box>
          ))}
        </List>
      )}
    </Box>
  );
};

export default TransactionList;
