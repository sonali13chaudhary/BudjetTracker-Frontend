import moment from "moment";
import {
  CurrencyRupee,
  CalendarToday,
  LocalOffer,
  ShoppingCart,
  Fastfood,
  DirectionsBus,
  Home,
  LocalHospital,
  School,
  SportsEsports,
  Tv,
} from "@mui/icons-material";

export const iconComponents = {
  CurrencyRupee: CurrencyRupee,
  CalendarToday: CalendarToday,
  LocalOffer: LocalOffer,
  ShoppingCart: ShoppingCart,
  Fastfood: Fastfood,
  DirectionsBus: DirectionsBus,
  Home: Home,
  LocalHospital: LocalHospital,
  School: School,
  SportsEsports: SportsEsports,
  Tv: Tv,
};

export const iconList = Object.keys(iconComponents).map((name) => ({
  name,
  IconComponent: iconComponents[name],
}));

export const RenderIcon = ({ iconName, ...props }) => {
  if (!iconName || !iconComponents[iconName]) {
    return null;
  }
  const IconComponent = iconComponents[iconName];
  return <IconComponent {...props} />;
};

export const calculateSummary = (transactions) => {
  const totalIncome = transactions
    .filter((t) => t?.type === "Income")
    .reduce((sum, t) => sum + t?.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t?.type === "Expense")
    .reduce((sum, t) => sum + t?.amount, 0);

  const balance = totalIncome - totalExpenses;

  return { totalIncome, totalExpenses, balance };
};

export const getMonthlyBudget = (budgets, month) => {
  return budgets?.[month] || 0;
};

export const filterTransactionsByMonth = (transactions, month) => {
  return transactions?.filter((t) => t?.date?.startsWith(month)) || [];
};

export const getCategoryWiseTotals = (transactions, categories) => {
  const result = {};

  transactions.forEach((transaction) => {
    const category = categories?.find(
      (c) => c?.id === transaction?.category_id
    );
    if (!category) return;

    if (!result[category.name]) {
      result[category.name] = {
        total: 0,
        color: category?.color,
        type: category?.type,
      };
    }

    result[category.name].total += transaction.amount;
  });

  return result;
};

export const getCategoryWiseTotalsArray = (transactions, categories) => {
  const totalsObj = getCategoryWiseTotals(transactions, categories);

  return Object.entries(totalsObj)?.map(([name, data]) => ({
    name,
    ...data,
  }));
};

export const getMonthlyTotals = (transactions) => {
  const result = {};

  transactions.forEach((transaction) => {
    const month = transaction?.date?.substring(0, 7);

    if (!result[month]) {
      result[month] = {
        income: 0,
        expenses: 0,
      };
    }

    if (transaction.type === "income") {
      result[month].income += transaction.amount;
    } else {
      result[month].expenses += transaction.amount;
    }
  });

  return result;
};

export const calculateBudgetVariance = (budget, expenses) => {
  return budget - expenses;
};

export const formatMonthYear = (value) => {
  const [year, month] = value.split("-");
  const date = new Date(`${year}-${month}-01`);
  return date?.toLocaleDateString("en-US", { year: "numeric", month: "long" });
};

export const formatCurrency = (amount) => {
  var amount = parseFloat(amount);
  if (isNaN(amount) || amount == null) {
    return "₹0.00";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (dateString) => {
  try {
    return moment(dateString)?.format("MMM DD, YYYY [at] h:mm A");
  } catch (error) {
    return dateString;
  }
};
