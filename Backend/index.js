const express=require('express');
const app=express();
const cors=require('cors');
const mysql2=require('mysql2');
app.use(cors());
app.use(express.json());

const db=mysql2.createConnection({
    host:'localhost',
    user:'root',
    password:'vanitha',
    database:'lostfound'
});

db.connect((err)=>{
    if(err){
      console.error('Error connecting to the database:', err);
        return;
    }else{
      console.log('Connected to the database');
      
    }
})

app.get('/',(req,res)=>{
  let sql="SELECT * FROM lostFoundData";
  db.query(sql,(err,result)=>{
    if(err){
      console.error('Error fetching data from the database:', err);
      res.status(500).send('Error fetching data from the database');
    }else{
      res.json(result);
    }
  })
})

app.post('/found',(req,res)=>{
  const {itemName,description,location,contactNumber}=req.body;
  let sql="INSERT INTO lostFoundData (itemName,description,location,contactNumber) VALUES (?,?,?,?)";
  db.query(sql,[itemName,description,location,contactNumber],(err,result)=>{
    if(err){
      console.error('Error inserting data into the database:', err);
      res.status(500).send('Error inserting data into the database');
    }
    else{
      res.status(200).send('Data inserted successfully');
    }
  })
})

app.delete('/delete/:id',(req,res)=>{
  const id=req.params.id;
  let sql="DELETE FROM lostFoundData WHERE id=?";
  db.query(sql,[id],(err,result)=>{
    if(err){
      console.error('Error deleting data from the database:', err);
      res.status(500).send('Error deleting data from the database');
    }
    else{
      res.status(200).send('Data deleted successfully');
    }
})
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})