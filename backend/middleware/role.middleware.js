const role = (...allowedRole) => {
    return (req, res, next) => {
        if (!allowedRole.includes(req.user.role)) {
            return res.status(403).json({ message: "No permission (Forbidden)" });
        }
        next();
    }
}
export default role;