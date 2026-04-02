import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { Box, Button, TextField, Avatar } from "@mui/material";
import {
  AddOutlined,
  ArrowOutwardOutlined,
  SouthEastOutlined,
} from "@mui/icons-material";
import {
  DataGrid,
  GridToolbarColumnsButton,
  GridToolbarContainer,
} from "@mui/x-data-grid";
import Create_or_update_Category from "./Create_or_update_Category";
import {
  useLazyGetCategoriesQuery,
  useDeleteCategoriesMutation,
} from "../../Redux/services/BudgetTrackerApi";
import { CustomPagination } from "../../Common/CustomPagination";
import { ActionButton } from "../../Common/ActionButton";
import { RenderIcon } from "./dataUtils";

function Categories({ useDetail }) {
  const [getCategoriesApi] = useLazyGetCategoriesQuery();
  const [categoriesApi] = useDeleteCategoriesMutation();
  const [category, setCategory] = useState({ flag: false, data: null });
  const [allCategory, setAllCategory] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [totalCountRes, setTotalCountRes] = useState(0);
  const [searchData, setSearchData] = useState("");

  const getCategories = async (page = 1) => {
    setPageNo(page);
    const response = await getCategoriesApi({
      user: useDetail.id,
      page: page,
      searchData: searchData,
    });
    const { data, error } = response;
    if (data) {
      setAllCategory(data.results);
      setTotalCountRes(data.count);
    }
  };
  const deleteCategorie = async (id) => {
    const response = await categoriesApi({
      id: id,
    });
    getCategories(pageNo);
  };

  useEffect(() => {
    const id = setTimeout(() => {
      getCategories(1);
    }, 500);

    return () => {
      clearTimeout(id);
    };
  }, [searchData, 500]);

  const ActionColumn = (row) => {
    return (
      <ActionButton
        onEdit={() => setCategory({ flag: true, data: row })}
        confirm={true}
        onDelete={() => deleteCategorie(row.id)}
        view={false}
      />
    );
  };

  const column = [
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      headerAlign: "left",
      align: "left",
      sortable: false,
      disableColumnMenu: true,
      renderCell: ({ row, value }) => (
        <Box sx={{ display: "flex" }}>
          <Box
            sx={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "10px",
            }}
          >
            <Avatar
              sx={{
                bgcolor: `${row?.color}20`,
                color: row?.color,
                width: 34,
                height: 34,
                mr: 2,
              }}
            >
              <RenderIcon iconName={row.icon} />
            </Avatar>
          </Box>
          <Box>
            <span
              style={{ color: row?.color, fontWeight: 700, marginLeft: "3px" }}
            >
              {value}
            </span>
          </Box>
        </Box>
      ),
    },
    {
      field: "type",
      headerName: "Type",
      flex: 1,
      headerAlign: "left",
      align: "left",
      sortable: false,
      disableColumnMenu: true,
      renderCell: ({ value }) => (
        <Box style={{ display: "flex", alignItems: "center" }}>
          {value === "Income" ? (
            <SouthEastOutlined style={{ color: "#12b76a" }} />
          ) : (
            <ArrowOutwardOutlined style={{ color: "#b4343a" }} />
          )}
          <span style={{ marginLeft: "6px" }}>{value}</span>
        </Box>
      ),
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
          onClick={() => setCategory({ flag: true, data: null })}
        >
          Category
        </Button>
      </Box>

      <Box
        display="flex"
        justifyContent="flex-end"
        alignItems="center"
        sx={{ width: "100%", mb: 2 }}
      >
        <TextField
          placeholder="Type to Search"
          value={searchData}
          onChange={(e) => setSearchData(e.target.value)}
          sx={{ width: "210px" }}
        />
      </Box>

      <DataGrid
        rows={allCategory}
        columns={column}
        paginationModel={{
          page: pageNo - 1,
          pageSize: 10,
        }}
        onPaginationModelChange={(newModel) => {
          const newPage = newModel.page + 1;
          getCategories(newPage);
        }}
        paginationMode="server"
        rowCount={totalCountRes}
        slots={{
          toolbar: CustomToolbar,
          pagination: CustomPagination,
        }}
        disableRowSelectionOnClick
      />

      {category.flag && (
        <Create_or_update_Category
          close={() => setCategory({ flag: false, data: null })}
          category={category}
          useDetail={useDetail}
          getCategories={getCategories}
        />
      )}
    </>
  );
}

export default connect((state) => ({
  useDetail: state?.auth?.user,
}))(Categories);
