const con = require('../../app/database_sql.js');
module.exports = class ContactRepository {

    async add(contact) {
        return await con.promise().query('INSERT INTO `contacts` SET ?', contact);
    }
    async getContacts() {
        return await con.promise().query('SELECT * FROM `users`').then((result) => { 
            return (result[0].length > 0 ? result[0] : null);
        });
    }
}; 