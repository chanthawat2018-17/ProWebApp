//-------- utils --------//
const createReject = function (reason = "") {
  return { success: false, reason: reason }
}

const createSuccess = function (data = {}) {
  return { success: true, data: data }
}

const checkNotAuth = function (context) {
  if (!context.auth) {
    return createReject("ไม่ได้เป็นสมาชิก")
  }
  
  return false
}

const checkNotAdmin = function (context) {
  if (!context.auth) {
    return createReject("ไม่ได้เป็นสมาชิก")
  }
  if (context.auth.token.role !== "admin") {
    return createReject("ไม่ใช่ผู้ดูแลระบบ")
  }

  return false
}

exports.createReject = createReject
exports.checkNotAuth = checkNotAuth
exports.createSuccess = createSuccess
exports.checkNotAdmin = checkNotAdmin

