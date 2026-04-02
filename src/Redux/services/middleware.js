import Alert from "../../Common/Alert";

export const responseMiddleware =
  (baseQueryFn) => async (args, api, extraOptions) => {
    const response = await baseQueryFn(args, api, extraOptions);
    const { error } = response;

    if (error) {
      const status = error?.status || error?.originalStatus;

      switch (status) {
        case 400:
          api.dispatch(Alert.error(error?.data?.detail || "Bad Request"));
          break;
        case 401:
          api.dispatch(Alert.warning(error?.data?.detail || "Session Expired"));
          break;
        case 403:
          api.dispatch(
            Alert.warning(error?.data?.detail || "Permission Denied")
          );
          break;
        case 404:
          api.dispatch(
            Alert.warning(error?.data?.detail || "Resource Not Found")
          );
          break;
        default:
          api.dispatch(Alert.error("Unexpected error"));
          break;
      }
    }

    const status = response.meta?.response?.status;
    const method = response.meta?.request?.method;

    switch (status) {
      case 201:
        api.dispatch(Alert.success("Successfully Created"));
        break;
      case 200:
        if (method === "PUT") {
          api.dispatch(Alert.success("Successfully Updated"));
        }
        break;
      case 204:
        api.dispatch(Alert.success("Action Completed Successfully"));
        break;
    }

    return response;
  };
