export function successResponse<T>(data: T, message = 'success') {
  return {
    statusCode: 200,
    message,
    data,
  };
}

export function paginatedResponse<T>(
  items: T[],
  meta: {
    total: number;
    page: number;
    limit: number;
    pageCount: number;
  },
  message = 'success',
) {
  return {
    statusCode: 200,
    message,
    data: items,
    meta,
  };
}
