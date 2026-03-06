//SQL
const connection=require('../config/db');
//Get all users
exports.getAllUsers=(req,res)=>{
    connection.query('SELECT * FROM student',(err,rows,fields)=>{
        if(err) throw err;
            res.json(rows);
    })
};

//Create a new user
exports.createUser=(req,res)=>{
    const {fullName,course,yearLevel,email}=req.body;
    connection.query('INSERT INTO student (fullName,course,yearLevel,email, dateEnrolled ) VALUES (?,?,?,?,now())',[fullName,course,yearLevel,email],(err,result)=>{
        if(err) throw err;
        res.json({message:'User created successfully', userId: result.insertId});
    })

};



