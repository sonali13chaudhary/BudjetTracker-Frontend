import React from "react";
import { Pagination, Stack, Typography } from "@mui/material";
import {
  gridPageCountSelector,
  gridPageSelector,
  useGridApiContext,
  useGridSelector,
} from "@mui/x-data-grid";

export const CustomPagination = () => {
  const apiRef = useGridApiContext();
  const page = useGridSelector(apiRef, gridPageSelector);
  const pageCount = useGridSelector(apiRef, gridPageCountSelector);

  const handlePageChange = (event, value) => {
    apiRef.current.setPage(value - 1);
  };

  return (
    <Stack
      justifyContent="space-between"
      alignItems="center"
      direction="row"
      sx={{ width: "100%" }}
    >
      {/* <Typography variant="subtitle2" sx={{ ml: 2 }}>
        Total entries:&nbsp;<b>{totalCount}</b>
      </Typography> */}

      <Pagination
        count={pageCount}
        shape="rounded"
        sx={{ ml: "auto" }}
        page={page + 1}
        onChange={handlePageChange}
      />
    </Stack>
  );
};
