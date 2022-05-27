// backend API errors

export const getErrorMessage = (error = {}) => {
  if (!error.response) {
    if (error.message === 'Failed to fetch') {
      return 'Network Error';
    }

    return 'Unhandled client error';
  }

  if (error.response.message) {
    return error.response.message;
  }

  return 'Unhandled API error';
};

export const getErrors = error => {
  let defaultError = '';
  let errors = {};
  if (!error.response) {
    if (error.message === 'Failed to fetch') {
      defaultError = 'Network Error';
    }
  }
  if (error.response.data) {
    if (error.response.data.errors) {
      errors = mapErrorMessages(error.response.data.errors);
    }
  }
  if (error.response.errors) {
    errors = mapErrorMessages(error.response.errors);
  }
  defaultError = 'Unhandled client error';
  return {
    defaultError,
    ...errors,
  };
};

const mapErrorMessages = (errors = {}) => {
  let errorMessages = {};
  Object.entries(errors).forEach(([key, [value]]) => {
    errorMessages = { ...errorMessages, [key]: value };
  });
  return errorMessages;
};
