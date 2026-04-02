import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import {
  Box,
  Button,
  TextField,
  Typography,
  Chip,
  Tooltip,
  MenuItem,
} from "@mui/material";
import {
  AddOutlined,
  ArrowOutwardOutlined,
  SouthEastOutlined,
  RotateLeft,
} from "@mui/icons-material";
import {
  DataGrid,
  GridToolbarColumnsButton,
  GridToolbarContainer,
} from "@mui/x-data-grid";
import Create_or_Update_Transaction from "./Create_or_Update_Transaction";
import {
  useLazyCategoriesListQuery,
  useLazyGetTransactionsQuery,
  useDeleteTransactionMutation,
} from "../../Redux/services/BudgetTrackerApi";
import { CustomPagination } from "../../Common/CustomPagination";
import { formatDate, formatCurrency } from "./dataUtils";
import { ActionButton } from "../../Common/ActionButton";

function Transaction({ useDetail }) {
  const [getCategoriesApi] = useLazyCategoriesListQuery();
  const [getTransactionsApi] = useLazyGetTransactionsQuery();
  const [deleteTransactionsApi] = useDeleteTransactionMutation();
  const [transaction, setTransaction] = useState({ flag: false, data: null });
  const [allCategory, setAllCategory] = useState([]);
  const [allTransactions, setAllTransactions] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [totalCountRes, setTotalCountRes] = useState(0);
  const [searchData, setSearchData] = useState("");
  const [start_date, setStartDate] = useState("");
  const [end_date, setEndDate] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");

  const getCategories = async () => {
    const response = await getCategoriesApi({ user: useDetail?.id });
    const { data } = response;
    if (data) setAllCategory(data);
  };

  const getTransaction = async (page = 1) => {
    setPageNo(page);
    const response = await getTransactionsApi({
      user: useDetail?.id,
      page,
      searchData,
      type: type,
      category_id: category,
      start_date: start_date || "",
      end_date: end_date || "",
    });
    const { data } = response;
    if (data) {
      setAllTransactions(data.results);
      setTotalCountRes(data.count);
    }
  };

  const deleteTransaction = async (id) => {
    const response = await deleteTransactionsApi({
      id: id,
    });
    getTransaction(pageNo);
  };

  useEffect(() => {
    if (useDetail?.id) getCategories();
  }, [useDetail]);

  useEffect(() => {
    const id = setTimeout(() => {
      getTransaction(1);
    }, 500);
    return () => clearTimeout(id);
  }, [searchData, start_date, end_date, type, category]);

  const CustomToolbar = () => (
    <GridToolbarContainer>
      <GridToolbarColumnsButton />
    </GridToolbarContainer>
  );

  const TransactionTypeChip = ({ type }) => (
    <Chip
      icon={
        type === "Income" ? <SouthEastOutlined /> : <ArrowOutwardOutlined />
      }
      label={type}
      color={type === "Income" ? "success" : "error"}
      size="small"
      variant="outlined"
    />
  );

  const ActionColumn = (row) => {
    return (
      <ActionButton
        onEdit={() => setTransaction({ flag: true, data: row })}
        confirm={true}
        onDelete={() => deleteTransaction(row.id)}
        view={false}
      />
    );
  };

  const columns = [
    {
      field: "id",
      headerName: "Transaction ID",
      flex: 1,
      width: 70,
    },
    {
      field: "type",
      headerName: "Type",
      flex: 1,
      renderCell: ({ value }) => <TransactionTypeChip type={value} />,
    },
    {
      field: "amount",
      headerName: "Amount",
      flex: 1,
      renderCell: ({ row, value }) => (
        <Typography
          color={row.type === "Income" ? "success.main" : "error.main"}
          fontWeight="medium"
          component="span"
        >
          {formatCurrency(value)}
        </Typography>
      ),
    },
    {
      field: "category_name",
      headerName: "Category",
      flex: 1,
    },
    {
      field: "date",
      headerName: "Date & Time",
      flex: 1,
      renderCell: ({ value }) => formatDate(value),
    },
    {
      field: "description",
      headerName: "Description",
      flex: 1,
      renderCell: ({ value }) => (
        <Tooltip title={value || "No description"} arrow placement="top-start">
          <Typography
            variant="body2"
            fontSize="0.875rem"
            component="span"
            noWrap
          >
            {value || "—"}
          </Typography>
        </Tooltip>
      ),
    },
    {
      field: "id+1",
      headerName: "Action",
      flex: 1,
      headerAlign: "center",
      align: "center",
      renderCell: ({ row }) => ActionColumn(row),
    },
  ];

  const resetFilter = () => {
    setSearchData("");
    setStartDate("");
    setEndDate("");
    setType("");
    setCategory("");
  };

  return (
    <>
      <Box display="flex" justifyContent="end" sx={{ mb: 2 }}>
        <Button
          variant="contained"
          startIcon={<AddOutlined />}
          onClick={() => setTransaction({ flag: true, data: null })}
        >
          Transaction
        </Button>
      </Box>

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        sx={{ width: "100%", mb: 2 }}
      >
        <TextField
          label="Start Date"
          type="datetime-local"
          value={start_date}
          onChange={(e) => setStartDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          label="End Date"
          type="datetime-local"
          value={end_date}
          onChange={(e) => setEndDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />

        <TextField
          sx={{ width: "210px" }}
          select
          label="Type"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <MenuItem value="Income">Income</MenuItem>
          <MenuItem value="Expense">Expense</MenuItem>
        </TextField>

        <TextField
          sx={{ width: "210px" }}
          select
          value={category}
          label="Category"
          onChange={(e) => setCategory(e.target.value)}
        >
          {allCategory?.map((cat) => (
            <MenuItem key={cat.id} value={cat.id}>
              {cat?.name}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          placeholder="Type to Search"
          value={searchData}
          onChange={(e) => setSearchData(e.target.value)}
          sx={{ width: "210px" }}
        />

        <Button
          variant="outlined"
          startIcon={<RotateLeft />}
          onClick={resetFilter}
        >
          Reset
        </Button>
      </Box>

      <DataGrid
        rows={allTransactions}
        columns={columns}
        paginationModel={{
          page: pageNo - 1,
          pageSize: 10,
        }}
        onPaginationModelChange={(newModel) => {
          const newPage = newModel.page + 1;
          getTransaction(newPage);
        }}
        paginationMode="server"
        rowCount={totalCountRes}
        slots={{
          toolbar: CustomToolbar,
          pagination: CustomPagination,
        }}
        disableRowSelectionOnClick
      />

      {transaction.flag && (
        <Create_or_Update_Transaction
          close={() => setTransaction({ flag: false, data: null })}
          transaction={transaction}
          allCategory={allCategory}
          useDetail={useDetail}
          getTransaction={getTransaction}
        />
      )}
    </>
  );
}

export default connect((state) => ({
  useDetail: state?.auth?.user,
}))(Transaction);
