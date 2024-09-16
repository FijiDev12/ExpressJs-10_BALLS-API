const { createPool } = require('mysql')

const sql = createPool({
    host : '188.166.181.248',
    user : 'root',
    password : '-m@st3r@Db2024!',
    database : 'Furion',
    connectionLimit: 0,
    authPlugins: {
        mysql_native_password: () => () => Buffer.from('-m@st3r@Db2024!')
    }
})


module.exports = sql

