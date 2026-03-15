require('dotenv').config();
const express=require('express');
const mysql=require('mysql2');
const app=express();
// const connection=mysql.createConnection({
//     host:process.env.DB_HOST,
//     user:process.env.DB_USER,
//     password:process.env.DB_PASSWORD,
//     database:process.env.DB_NAME
// });

// connection.connect((err)=>{
//     if(err){
//         return console.log("error "+err.message);
//     }
//     console.log("Mysql connection successfully..")
// });



app.set('view engine','ejs');
app.use(express.json());
app.get('/',(req,res)=>{
    const pageno=parseInt(req.query.page) || 1;
     res.render('studentdata',{pageno}); 
});

app.listen(process.env.PORT,()=>{
console.log("success");
});