const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Diamond Aircraft API',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

module.exports = router;
