const express = require('express');
const router = express.Router();

router.get('/', function (req, res, next) {
    
    res.locals.pageData = { title: 'กีรินทร์ ทันใจ (6740206054)' }; 
    res.render('pages/index');
});

module.exports = router;