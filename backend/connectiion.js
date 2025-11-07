 const mongoose = require('mongoose');
  
 const url=  "mongodb+srv://bhoomi1812:1234@cluster0.vrz4iig.mongodb.net/<dbname>?retryWrites=true&w=majority";
  mongoose.connect(url)
  .then((result) => {
     console.log("database connection sucessfully");
     
  }).catch((err) => {
    console.log(err);
    
    
  });
   
   module.exports=mongoose;