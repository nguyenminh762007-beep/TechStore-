const crypto = require("node:crypto");

const USERNAME = String(process.env.ADMIN_USERNAME || "admin");
const PASSWORD = String(process.env.ADMIN_PASSWORD || "Admin@123");
const sessions = new Map();
const COOKIE_NAME = "techstore_admin_session";

function safeEqual(a, b) {
    const left = Buffer.from(String(a));
    const right = Buffer.from(String(b));
    if (left.length !== right.length) {
        return false;
    }
    return crypto.timingSafeEqual(left, right);
}

function createSession(username) {
    const token = crypto.randomBytes(32).toString("hex");
    sessions.set(token, { username, createdAt: Date.now() });
    return token;
}

function destroySession(req) {
    const token = getSessionToken(req);
    if (token) sessions.delete(token);
}

function getSessionToken(req) {
    const cookieHeader = req.headers.cookie || "";
    const match = cookieHeader
        .split(";")
        .map((item) => item.trim())
        .find((item) => item.startsWith(`${COOKIE_NAME}=`));
    return match ? match.slice(COOKIE_NAME.length + 1) : null;
}

function isAuthenticated(req) {
    const token = getSessionToken(req);
    if (!token) return false;
    return sessions.has(token);
}

function verifyCredentials(username, password) {
    return safeEqual(username, USERNAME) && safeEqual(password, PASSWORD);
}

function sessionCookie(token) {
    return `${COOKIE_NAME}=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800`;
}

function clearSessionCookie() {
    return `${COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0`;
}

function requireAdmin(req, res, next) {
    if (!isAuthenticated(req)) {
        return res.status(401).json({
            success: false,
            message: "Vui lòng đăng nhập để truy cập trang quản trị."
        });
    }
    next();
}

module.exports = {
    COOKIE_NAME,
    createSession,
    destroySession,
    isAuthenticated,
    requireAdmin,
    sessionCookie,
    clearSessionCookie,
    verifyCredentials
};
