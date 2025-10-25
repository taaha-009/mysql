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
    let sql = "Drop Table Student"
    connection.query(sql,function(err,result){
        if (err) throw err;
        console.log("Table Dropped D8");
    });
});