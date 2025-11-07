
const express = require('express');
const Model= require('../models/Usermodels');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();
const router = express.Router();

 
//add user
router.post("/add",(req,res) => {
     console.log( req.body);

      new Model(req.body).save()
      .then((result) => {
          res.status(200).json(result);
      }).catch((err) => {
        res.status(500).json(err);
      });
     });
     
//getall users
router.get("/getall",(req,res)=>{
      console.log(req.body)
        Model.find()
      .then((result) => {
        res.status(200).json(result);
        
      }).catch((err) => {
        res.status(500).json(err);
      });
     });

     //get by id
router.get("/getbyid/:id",(req,res)=>{
      Model.findById(req.params.id)
      .then((result) => {
        res.status(200).json(result)
        
      }).catch((err) => {
         res.status(500).json(err);
      });
     }
        );

        router.post('/authenticate', (req, res) => {
  const { email, password } = req.body;
  Model.findOne({ email, password })
    .then((result) => {
      if (result) {
        const { _id, name, email } = result;

        jwt.sign(
          { _id, name },   // ✅ role add kiya
          process.env.JWT_SECRET,
          { expiresIn: '1h' },
          (err, token) => {
            if (err) {
              res.status(500).json(err);
            } else {
              res.status(200).json({
                token,
                user: { _id, name, email }   // ✅ role return
              });
            }
          }
        );
      } else {
        res.status(401).json({ message: "invalid credentials" });
      }
    })
    .catch((err) => {
      res.status(500).json(err);
    });
});

 
module.exports = router;