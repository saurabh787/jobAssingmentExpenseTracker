export function getApiErrorMessage(error: unknown) {
  if (typeof error === "object" && error !== null) {
    const candidate = error as {
      response?: {
        data?: {
          message?: string;
          errors?: Record<string, string>;
        };
      };
      message?: string;
    };

    const fieldErrors = candidate.response?.data?.errors;
    if (fieldErrors) {
      return Object.values(fieldErrors).join(" ");
    }

    const message = candidate.response?.data?.message ?? candidate.message;
    if (message) {
      return message;
    }
  }

  return "Something went wrong. Please try again.";
}
