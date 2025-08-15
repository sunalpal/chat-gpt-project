const express=require('express');
const {getRegisterController}=require('../controllers/authcontrollers')
const router=express.Router();

router.get('/register',getRegisterController)

module.exports=router;