const connection = require('../config/database');

class Model_Users {

    static async getAll(){
        return new Promise((resolve, reject) => {
            connection.query('select * from users order by id desc', (err, rows) => {
                if(err){
                    reject(err);
                }else{
                    resolve(rows);
                }
            });
        });
    }

    static async Store(Data){
        return new Promise((resolve, reject) => {
            connection.query('insert into users set ?', Data, (err, rows) => {
                if(err){
                    reject(err);
                }else{
                    resolve(rows);
                }
            });
        });
    }

    static async getId(id){
        return new Promise((resolve, reject) => {
            connection.query('select * from users where id = ' + id, (err, rows) => {
                if(err){
                    reject(err);
                }else{
                    resolve(rows);
                }
            });
        });
    }

    static async Update(id, Data){
        return new Promise((resolve, reject) => {
            connection.query('update users set ? where id =' + id, Data, (err, rows) => {
                if(err){
                    reject(err);
                }else{
                    resolve(rows);
                }
            });
        });
    }

    static async Delete(id){
        return new Promise((resolve, reject) => {
            connection.query('delete from users where id = ' + id, (err, rows) => {
                if(err){
                    reject(err);
                }else{
                    resolve(rows);
                }
            });
        });
    }

    static async getByUsername(username){
        return new Promise((resolve, reject) => {
            connection.query('select * from users where username = ?', [username], (err, rows) => {
                if(err){
                    reject(err);
                }else{
                    resolve(rows);
                }
            });
        });
    }
}

module.exports = Model_Users;
