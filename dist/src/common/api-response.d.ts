export declare function successResponse<T>(data: T, message?: string): {
    statusCode: number;
    message: string;
    data: T;
};
export declare function paginatedResponse<T>(items: T[], meta: {
    total: number;
    page: number;
    limit: number;
    pageCount: number;
}, message?: string): {
    statusCode: number;
    message: string;
    data: T[];
    meta: {
        total: number;
        page: number;
        limit: number;
        pageCount: number;
    };
};
