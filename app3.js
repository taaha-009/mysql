const mysql = require('mysql2'); // Or const mysql = require('mysql2');

const connection = mysql.createConnection({

    host: 'localhost', // Your MySQL host (e.g., 'localhost', IP address)

    user: 'root', // Your MySQL username

    password: '', // Your MySQL password

    database: 'app' // The name of your database

});

connection.connect((err) => {
    if (err) throw err
    console.log("connected");
    let sql = "INSERT INTO Students(Student_ID, Student_FirstName, Student_LastName, Student_City, Student_Grade) VALUES(1, 'Riya', 'Rina', 'Dhaka', '9')";
    connection.query(sql,function(err,result){
        if (err) throw err;
        console.log("Data inserted in D8");
    });
});