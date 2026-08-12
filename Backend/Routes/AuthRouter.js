// const { singup } = require('../Controlers/AuthController');
// const { singupValidation } = require('../Middlewares/AuthValidation');

// const router = require('express').Router();

// router.post('/login',(req,res) => {
//     res.send('login success');
// });

// router.post('/singup',singupValidation, singup)

// module.exports = router;

 

// ---------------




const { singup, login } = require('../Controlers/AuthController');
const { singupValidation, loginValidation } = require('../Middlewares/AuthValidation');

const router = require('express').Router();


router.post('/login',loginValidation, login);
router.post('/singup',singupValidation, singup);

module.exports = router;

