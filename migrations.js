require('dotenv').config()
const con = require('./app/database_sql.js');
con.promise().query("SELECT 'construire la bdd à la place de cette requête'").then(([rows]) => {
    console.log(Object.values(rows[0]));
    process.exit();
});
