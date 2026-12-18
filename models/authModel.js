const db = require('../config/db');

const checkUser = (username, email, callback) => {
    const sql = "SELECT * FROM users WHERE username = ? OR email = ?";
    const values = [username, email];

    db.query(sql, values, (err, result) => {
        if(err) {
            return callback(err, null)
        }

        return callback(null, result)
    })
}

const createUser = (username, email, password, callback) => {
    const sql = "INSERT INTO users (username, email, password) VALUES (?,?,?)";
    const values = [username, email, password];
    
    db.query(sql, values, (err, result) => {
        if(err) {
            return callback(err, null)
        }

        return callback(null, result)
    })
}

const findUser = (identifier, callback) => {
    const sql = "SELECT * FROM users WHERE username = ? or email = ?";
    const values = [identifier, identifier];

    db.query(sql, values, (err, result) => {
        if(err) {
            return callback(err, null)
        }

        return callback(null, result)
    })
}

const findUserByEmail = (email, callback) => {
    const sql = 'SELECT * FROM users WHERE email = ?';
    const values = [email];

    db.query(sql, values, (err, result) => {
        if(err) {
            return callback(err, null);
        }

        return callback(null, result);
    })
}

const saveResetToken = (userId, resetToken, resetTokenExpires, callback) => {
    const sql = 'UPDATE users SET reset_token = ?, reset_token_expires = ? WHERE id = ?';
    const values = [resetToken, resetTokenExpires, userId]

    db.query(sql, values, (err, result) => {
        if(err) {
            return callback(err, null);
        }

        return callback(null, result);
    })
}

const resetPassword = (token, hashedPassword, callback) => {
    const sql = `
    UPDATE users
    SET password = ?, reset_token = NULL, reset_token_expires = NULL
    WHERE reset_token = ?
    `
    const values = [hashedPassword, token]

    db.query(sql, values, (err, result) => {
        if(err) {
            return callback(err, null);
        }

        return callback(null, result);
    })
}

const findUserByResetToken = (token, callback) => {
    const sql = `SELECT * FROM users WHERE reset_token = ?`;
    const values = [token];

    db.query(sql, values, (err, result) => {
        if(err) {
            return callback(err, null);
        }

        return callback(null, result);
    })
}

module.exports = {
    checkUser,
    createUser,
    findUser,
    findUserByEmail,
    saveResetToken,
    resetPassword,
    findUserByResetToken
};