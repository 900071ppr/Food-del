const adminMiddleware = (req, res, next) => {
  const isAdmin = req.body.isAdmin; // adjust this logic to your app
  if (!isAdmin) {
    return res.status(403).json({ success: false, message: "Admin access denied" });
  }
  next();
};

export default adminMiddleware;
