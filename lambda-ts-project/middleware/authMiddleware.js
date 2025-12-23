module.exports = (req, res, next) => {
    console.log("middleware");
    
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ error: 'Missing authorization header' });
  }

  const token = authHeader.replace('Bearer ', '');
  if (token !== 'mockToken123') {
    return res.status(403).json({ error: 'Invalid token' });
  }

  next();
};
