export const auth = (req, res, next) => {
// TEMP: force user (no real auth)
req.user = {
id: "test-user",
role: "admin"
};

next();
};

