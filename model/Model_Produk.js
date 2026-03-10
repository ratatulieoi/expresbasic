const connection = require('../config/database');

class Model_Produk {

    static async getAll(){
        return new Promise((resolve, reject) => {
            connection.query('select * from produk a left join kategori b on b.id_kategori=a.kategori_id order by a.id desc', (err, rows) => {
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
            connection.query('insert into produk set ?', Data, (err, rows) => {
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
            connection.query('select * from produk a left join kategori b on b.id_kategori=a.kategori_id where a.id = ' + id, (err, rows) => {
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
            connection.query('update produk set ? where id =' + id, Data, (err, rows) => {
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
            connection.query('delete from produk where id = ' + id , (err, rows) => {
                if(err){
                    reject(err);
                }else{
                    resolve(rows);
                }
            });
        });
    }
}

module.exports = Model_Produk;
