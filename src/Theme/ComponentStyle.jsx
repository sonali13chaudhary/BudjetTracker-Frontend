export const ComponentStyles = {
  MuiPaper: {
    styleOverrides: {
      root: {
        boxShadow:
          "rgba(159, 162, 191, 0.18) 0px 9px 16px, rgba(159, 162, 191, 0.32) 0px 2px 2px",
      },
    },
  },

  MuiDivider: {
    styleOverrides: {
      root: {
        borderColor: "#dee2e6",
      },
    },
  },

  MuiTooltip: {
    styleOverrides: {
      tooltip: {
        backgroundColor: "#223354",
        color: "white",
        fontSize: "12px",
        padding: "8px 12px",
        borderRadius: "9px",
        textTransform: "capitalize",
      },
      arrow: {
        "&::before": {
          backgroundColor: "#223354",
        },
      },
    },
  },

  MuiTableHead: {
    styleOverrides: {
      root: {
        background: "#012425",
        ".MuiTableCell-root": {
          fontWeight: 600,
          fontSize: "13px",
          padding: "8px 16px",
          color: "#fff",
        },
      },
    },
  },

  MuiTableBody: {
    styleOverrides: {
      root: {
        ".MuiTableRow-root": {
          "&:nth-of-type(even)": {
            backgroundColor: "#f9fafe",
          },
        },
        ".MuiTableCell-root": {
          fontWeight: 500,
          color: "#012425",
          fontSize: "14px",
          padding: "10px 16px",
          borderBottom: "0.8px solid #d7dae3",
        },
      },
    },
  },

  MuiCssBaseline: {
    styleOverrides: {
      body: {
        "&::-webkit-scrollbar, & *::-webkit-scrollbar": {
          backgroundColor: "#fff",
          width: "6px",
        },
        "&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb": {
          borderRadius: 8,
          backgroundColor: "#b4afaf",
        },
        "&::-webkit-scrollbar-thumb:focus, & *::-webkit-scrollbar-thumb:focus":
          {
            backgroundColor: "#959595",
          },
        "&::-webkit-scrollbar-thumb:active, & *::-webkit-scrollbar-thumb:active":
          {
            backgroundColor: "#959595",
          },
        "&::-webkit-scrollbar-thumb:hover, & *::-webkit-scrollbar-thumb:hover":
          {
            backgroundColor: "#959595",
          },
        "&::-webkit-scrollbar-corner, & *::-webkit-scrollbar-corner": {
          backgroundColor: "#2b2b2b",
        },
      },
    },
  },

  MuiPagination: {
    styleOverrides: {
      root: ({ theme }) => ({
        ".MuiPaginationItem-root.Mui-selected": {
          background: "#012425",
          color: "#fff",
          "&:hover": {
            background: "#012425",
          },
        },
      }),
    },
  },

  MuiTextField: {
    styleOverrides: {
      root: {
        ".MuiFormLabel-root": {
          "&.MuiInputLabel-root": {
            transform: "translate(14px, 8px) scale(1)",
            "&.Mui-focused": {
              transform: "translate(14px, -9px) scale(0.75)",
            },
          },
          "&.MuiInputLabel-shrink": {
            transform: "translate(14px, -9px) scale(0.75)",
          },
        },

        ".MuiFormLabel-filled": {
          "&.MuiInputLabel-root": {
            transform: "translate(14px, -9px) scale(0.75)",
          },
        },

        "& .MuiInputBase-root": {
          height: "auto",

          "& .Mui-disabled": {
            WebkitTextFillColor: "#012425",
            background: "#fff",
            cursor: "no-drop",
          },
        },
        "& .MuiInputBase-multiline": {
          height: "auto",
        },

        "& .MuiInputBase-input": {
          padding: "8px 14px",
        },
        " .MuiOutlinedInput-notchedOutline": {
          borderColor: "#ebebeb",
        },
        "& .Mui-focused": {
          "& .MuiOutlinedInput-notchedOutline": {},
        },
      },
    },
  },

  MuiAutocomplete: {
    styleOverrides: {
      root: {
        ".MuiOutlinedInput-root": {
          paddingTop: 0,
          paddingBottom: 0,
        },
      },
    },
  },
  MuiSelect: {
    styleOverrides: {
      root: {
        height: "38px",
        " .MuiOutlinedInput-notchedOutline": {
          borderColor: "#dee2e6",
        },
      },
    },
  },

  MuiBackdrop: {
    styleOverrides: {
      root: {
        backdropFilter: "blur(2px)",
        backgroundColor: "#00000000",
      },
    },
  },

  MuiFormControlLabel: {
    styleOverrides: {
      root: {
        ".MuiFormControlLabel-label": {
          fontSize: "14px",
        },
      },
    },
  },

  MuiSnackbar: {
    styleOverrides: {
      root: {
        ".MuiAlert-root": {
          height: "50px",
          alignItems: "center",
          fontSize: "14px",
        },
        ".MuiAlert-icon": {
          display: "none",
        },
        ".MuiAlert-standardSuccess": {
          background: "#58ca23",
          color: "#fff",
        },
        ".MuiAlert-standardError": {
          background: "#ff1943",
          color: "#fff",
        },
        ".MuiAlert-standardWarning": {
          background: "#ffa31a",
          color: "#fff",
          fontWeight: 600,
        },
      },
    },
  },

  MuiDataGrid: {
    styleOverrides: {
      root: {
        ".MuiDataGrid-columnHeader": {
          backgroundColor: "#012425",
          color: "#ffffff",
        },
        borderColor: "#ededed",
        ".MuiDataGrid-main": {
          ".MuiDataGrid-columnHeaders": {
            minHeight: "45.5px !important",
            maxHeight: "45.5px !important",
            ".MuiCheckbox-root": {
              color: "#fff",
            },
          },
          ".MuiDataGrid-columnHeadersInner": {
            background: "#012425",
            color: "#fff",
          },

          ".MuiIconButton-root": {
            color: "#fff",
          },
        },

        ".MuiDataGrid-row": {
          fontSize: "13px",
          "&:nth-of-type(even)": {
            background: "#f9fafe",
          },
        },

        ".MuiDataGrid-withBorderColor": {
          borderColor: "#d7dae3",
          borderWidth: "0.5px",
        },

        ".MuiDataGrid-virtualScroller": {
          minHeight: "200px",
        },

        ".MuiDataGrid-cell:focus": {
          outline: "none",
        },
      },
    },
  },
};
