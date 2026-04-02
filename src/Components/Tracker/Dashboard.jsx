import { useEffect, useState } from "react";
import { connect } from "react-redux";
import {
  Box,
  Grid,
  Typography,
  Paper,
  FormControl,
  Tabs,
  Tab,
  Card,
  TextField,
} from "@mui/material";
import { PageHeader } from "../../Common/PageHeader";
import { LocalAtmOutlined } from "@mui/icons-material";
import { useLazyGetFinancialdataQuery } from "../../Redux/services/BudgetTrackerApi.js";
import SummaryCard from "./SummaryCard.jsx";
import BudgetChart from "./BudgetChart.jsx";
import CategoryPieChart from "./CategoryPieChart.jsx";
import TransactionList from "./TransactionList.jsx";
import MonthlyTrendsChart from "./MonthlyTrendsChart.jsx";

import {
  filterTransactionsByMonth,
  calculateSummary,
  getMonthlyBudget,
  getCategoryWiseTotals,
} from "./dataUtils";

const Dashboard = ({ useDetail }) => {
  const [getApi] = useLazyGetFinancialdataQuery();
  const [currentMonth, setCurrentMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );
  const [tabValue, setTabValue] = useState(0);
  const [allData, setAllData] = useState({});

  const currentMonthTransactions = filterTransactionsByMonth(
    allData?.transactions,
    currentMonth
  );

  const { totalIncome, totalExpenses, balance } = calculateSummary(
    currentMonthTransactions
  );

  const currentBudget = getMonthlyBudget(allData?.budgets, currentMonth);
  const budgetVariance = currentBudget - totalExpenses;

  const categoryTotals = getCategoryWiseTotals(
    currentMonthTransactions,
    allData?.categories
  );

  const handleTabChange = (event, newValue) => setTabValue(newValue);
  const handleMonthChange = (event) => setCurrentMonth(event.target.value);

  const getData = async () => {
    const response = await getApi({
      user: useDetail.id,
      month: currentMonth,
    });
    const { data } = response;
    if (data) {
      setAllData(data);
    }
  };

  useEffect(() => {
    const id = setTimeout(() => {
      getData();
    }, 500);
    return () => clearTimeout(id);
  }, [currentMonth]);

  return (
    <>
      <PageHeader
        title={"Financial Dashboard"}
        icon={LocalAtmOutlined}
        iconColor="success"
        children={
          <FormControl variant="outlined" size="small" className="min-w-40">
            <TextField
              labelId="month-select-label"
              id="month-select"
              value={currentMonth}
              onChange={handleMonthChange}
              label="Month"
              type="month"
              InputLabelProps={{
                shrink: true,
              }}
            />
          </FormControl>
        }
      />

      <Grid container spacing={3} sx={{ mt: 5, mb: 3 }}>
        <Grid item xs={12} md={4} sx={{ width: "24%" }}>
          <Paper className="p-4 h-full shadow-md">
            <SummaryCard
              title="Total Income"
              amount={totalIncome}
              iconName="TrendingUp"
              bgClor="linear-gradient(135deg, rgb(255, 247, 32) 0%, rgb(60, 213, 0) 100%)"
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={4} sx={{ width: "24%" }}>
          <Paper className="p-4 h-full shadow-md">
            <SummaryCard
              title="Total Expenses"
              amount={totalExpenses}
              iconName="TrendingDown"
              bgClor="#ff1943"
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={4} sx={{ width: "23%" }}>
          <Paper className="p-4 h-full shadow-md">
            <SummaryCard
              title="Difference"
              amount={totalIncome - totalExpenses}
              iconName="CodeOutlined"
              bgClor="linear-gradient(-20deg, rgb(61, 43, 118) 0%, rgba(78, 67, 118, 0.37) 100%)"
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={4} sx={{ width: "23%" }}>
          <Paper className="p-4 h-full shadow-md">
            <SummaryCard
              title="Balance"
              amount={balance}
              iconName="Wallet"
              bgClor="linear-gradient(135deg, rgb(252, 207, 49) 0%, rgb(245, 85, 85) 100%)"
            />
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6} sx={{ width: "50%" }}>
          <Card sx={{ p: 2 }}>
            <Box className="flex justify-between items-center mb-4">
              <Typography sx={{ fontWeight: 600, fontSize: "18px" }}>
                Budget vs. Expenses
              </Typography>
              <Typography>
                Budget: ₹{currentBudget} | Variance:
                <span
                  className={
                    budgetVariance >= 0 ? "text-green-500" : "text-red-500"
                  }
                >
                  {" "}
                  ₹{Math.abs(budgetVariance)}{" "}
                  {budgetVariance >= 0 ? "under" : "over"}
                </span>
              </Typography>
            </Box>
            <BudgetChart budget={currentBudget} expenses={totalExpenses} />
          </Card>
        </Grid>

        <Grid item xs={12} md={6} sx={{ width: "48%" }}>
          <Card sx={{ p: 2 }}>
            <Typography sx={{ fontWeight: 600, fontSize: "18px" }}>
              Expense Categories
            </Typography>
            <CategoryPieChart categoryTotals={categoryTotals} />
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mt: 3 }}>
        <Grid item xs={12} md={6} sx={{ width: "50%" }}>
          <Card sx={{ p: 2 }}>
            <Tabs value={tabValue} onChange={handleTabChange} className="mb-4">
              <Tab label="All Transactions" />
              <Tab label="Income" />
              <Tab label="Expenses" />
            </Tabs>

            <TransactionList
              transactions={currentMonthTransactions}
              categories={allData?.categories}
              tabValue={tabValue}
            />
          </Card>
        </Grid>

        <Grid item xs={12} md={6} sx={{ width: "48%" }}>
          <Card sx={{ p: 2 }}>
            <Typography sx={{ fontWeight: 600, fontSize: "18px", mb: 4 }}>
              Monthly Trends
            </Typography>
            <MonthlyTrendsChart
              key={allData?.monthlyData}
              monthlyData={allData?.monthlyData || []}
            />
          </Card>
        </Grid>
      </Grid>
    </>
  );
};

export default connect((state) => ({
  useDetail: state?.auth?.user,
}))(Dashboard);
