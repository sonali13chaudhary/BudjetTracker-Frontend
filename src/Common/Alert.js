import { handleToast } from "../Redux/toastSlice";

class Alert {
  static warning(message) {
    return handleToast({
      open: true,
      type: "warning",
      message,
    });
  }

  static success(message) {
    return handleToast({
      open: true,
      type: "success",
      message,
    });
  }

  static error(message) {
    return handleToast({
      open: true,
      type: "error",
      message,
    });
  }
}
export default Alert;
