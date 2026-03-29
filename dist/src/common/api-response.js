"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.successResponse = successResponse;
exports.paginatedResponse = paginatedResponse;
function successResponse(data, message = 'success') {
    return {
        statusCode: 200,
        message,
        data,
    };
}
function paginatedResponse(items, meta, message = 'success') {
    return {
        statusCode: 200,
        message,
        data: items,
        meta,
    };
}
//# sourceMappingURL=api-response.js.map