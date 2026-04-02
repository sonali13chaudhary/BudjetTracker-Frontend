import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { Box, Button, TextField } from "@mui/material";
import { AddOutlined, LocalAtmOutlined } from "@mui/icons-material";
import {
  DataGrid,
  GridToolbarColumnsButton,
  GridToolbarContainer,
} from "@mui/x-data-grid";
import {
  useLazyGetBudgetsQuery,
  useDeleteBudgetMutation,
} from "../../Redux/services/BudgetTrackerApi";
import { CustomPagination } from "../../Common/CustomPagination";
import { ActionButton } from "../../Common/ActionButton";
import Create_or_Update_Budget from "./Create_or_Update_Budget.jsx";
import { formatMonthYear } from "./dataUtils.js";
function Budget({ useDetail }) {
  const [getApi] = useLazyGetBudgetsQuery();
  const [deleteApi] = useDeleteBudgetMutation();
  const [monthly_budget, setMonthly_budget] = useState({
    flag: false,
    data: null,
  });
  const [allBudget, setAllbudget] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [totalCountRes, setTotalCountRes] = useState(0);
  const [searchData, setSearchData] = useState("");
  const [month, setMonth] = useState("");

  const getBudget = async (page = 1) => {
    setPageNo(page);
    const response = await getApi({
      user: useDetail.id,
      page: page,
      searchData: searchData,
      month: month,
    });
    const { data, error } = response;
    if (data) {
      setAllbudget(data.results);
      setTotalCountRes(data.count);
    }
  };

  const deleteBudget = async (id) => {
    const response = await deleteApi({
      id: id,
    });
    getBudget(pageNo);
  };

  useEffect(() => {
    const id = setTimeout(() => {
      getBudget(1);
    }, 500);

    return () => {
      clearTimeout(id);
    };
  }, [searchData, month]);

  const ActionColumn = (row) => {
    return (
      <ActionButton
        onEdit={() => setMonthly_budget({ flag: true, data: row })}
        confirm={true}
        onDelete={() => deleteBudget(row.id)}
        view={false}
      />
    );
  };

  const column = [
    {
      field: "total_budget_amount",
      headerName: "Budget Amount",
      flex: 1,
      headerAlign: "left",
      align: "left",
      sortable: false,
      disableColumnMenu: true,
      renderCell: ({ value }) => (
        <Box style={{ display: "flex", alignItems: "center" }}>
          <LocalAtmOutlined style={{ color: "#12b76a" }} />
          <span style={{ marginLeft: "6px", fontWeight: 700 }}>{value}</span>
        </Box>
      ),
    },
    {
      field: "month",
      headerName: "Month",
      flex: 1,
      headerAlign: "left",
      align: "left",
      sortable: false,
      disableColumnMenu: true,
      renderCell: ({ value }) => formatMonthYear(value),
    },

    {
      field: "id",
      headerName: "Action",
      flex: 1,
      headerAlign: "center",
      align: "center",
      renderCell: ({ row }) => ActionColumn(row),
    },
  ];

  const CustomToolbar = () => (
    <GridToolbarContainer>
      <GridToolbarColumnsButton />
    </GridToolbarContainer>
  );

  return (
    <>
      <Box display="flex" justifyContent="end" sx={{ mb: 2 }}>
        <Button
          variant="contained"
          startIcon={<AddOutlined />}
          onClick={() => setMonthly_budget({ flag: true, data: null })}
        >
          Monthly Budget
        </Button>
      </Box>

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        sx={{ width: "100%", mb: 2 }}
      >
        <TextField
          label="Month"
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          InputLabelProps={{
            shrink: true,
          }}
        />

        <TextField
          placeholder="Type to Search"
          value={searchData}
          onChange={(e) => setSearchData(e.target.value)}
          sx={{ width: "210px" }}
        />
      </Box>

      <DataGrid
        rows={allBudget}
        columns={column}
        paginationModel={{
          page: pageNo - 1,
          pageSize: 10,
        }}
        onPaginationModelChange={(newModel) => {
          const newPage = newModel.page + 1;
          getBudget(newPage);
        }}
        paginationMode="server"
        rowCount={totalCountRes}
        slots={{
          toolbar: CustomToolbar,
          pagination: CustomPagination,
        }}
        disableRowSelectionOnClick
      />

      {monthly_budget.flag && (
        <Create_or_Update_Budget
          close={() => setMonthly_budget({ flag: false, data: null })}
          monthly_budget={monthly_budget}
          useDetail={useDetail}
          getBudget={getBudget}
        />
      )}
    </>
  );
}

export default connect((state) => ({
  useDetail: state?.auth?.user,
}))(Budget);
