// Keeps every success response in the same shape:
// { success: true, message: "...", data: {...} }
export function sendSuccess(res, { statusCode = 200, message = "Success", data = {} }) {
  return res.status(statusCode).json({ success: true, message, data });
}
