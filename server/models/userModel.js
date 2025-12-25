const db = require('../config/db');

const getUsers = (callback) => {
    db.all('SELECT * FROM users', callback);
};

const addUser = (user, callback) => {
    db.run('INSERT INTO users (name, email) VALUES (?, ?)', 
        [user.name, user.email], 
        function(err) {
            callback(err, { id: this.lastID, ...user });
        }
    );
};

const deleteUser = (id, callback) => {
    db.run('DELETE FROM users WHERE id = ?', [id], callback);
};

module.exports = { getUsers, addUser, deleteUser };

