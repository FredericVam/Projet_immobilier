const con = require('../../app/database_sql.js');
module.exports = class RealtyRepository {

    async add(realty) {
        return await con.promise().query('INSERT INTO `realties` SET ?', realty);
    }
    async getRealties() {
        return await con.promise().query('SELECT * FROM `realties`').then((result) => { 
            return (result[0].length > 0 ? result[0] : null);
        });
    }

    async getRealtyById(id) {
        return await con.promise().query('SELECT * FROM `realties` WHERE ?', { id }).then((result) => { 
            return (result[0].length > 0 ? result[0][0] : null);
        });
    }

    async getUserByEmail(email) {
        return await con.promise().query('SELECT * FROM `realties` WHERE ?', { email }).then((result) => { 
            return (result[0].length > 0 ? result[0][0] : null);
        });
    }





    async deleteRealty(id) {
        return await con.promise().query('DELETE FROM `realties` WHERE ?', { id });
    }

    async update(id, realty) {
        
        return await con.promise().query('UPDATE `realties` SET ? WHERE ?', [realty, {id}] );
    }
}; 