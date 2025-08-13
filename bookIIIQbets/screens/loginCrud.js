import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase({ name: 'UserLogin.db', location: 'default' }, () => {}, error => console.log(error));

const LoginDatabaseService = {
  createTable: () => {
    db.transaction(tx => {
      tx.executeSql(
        'CREATE TABLE IF NOT EXISTS tbl_user_login (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT, password TEXT, firstName TEXT, agentUsername TEXT, bank TEXT);'
      );
    }, (error) => {
      console.log("Error creating table", error);
    }, () => {
      console.log("Table created successfully");
    });
  },

  insertUserDetails: (username, password, firstName, agentUsername, bank) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO tbl_user_login (username, password, firstName, agentUsername, bank) VALUES (?, ?, ?, ?, ?)', 
        [username, password, firstName, agentUsername, bank],
        (_, result) => {
          console.log('User details inserted', result);
        },
        error => {
          console.error('Error inserting user details:', error);
        }
      );
    });
  },

  deleteUserDetails: () => {
    db.transaction(tx => {
      tx.executeSql(
        'DELETE FROM tbl_user_login;', 
        [],
        (_, { rowsAffected }) => {
          console.log('Deleted rows:', rowsAffected);
        },
        error => {
          console.error('Error deleting user details:', error);
        }
      );
    });
  },

  retrieveUserDetails: () => {
    return new Promise((resolve, reject) => {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT * FROM tbl_user_login;',
          [],
          (_, result) => {
            let userData = [];
            const len = result.rows.length;
            for (let i = 0; i < len; i++) {
              let row = result.rows.item(i);
              userData.push(row);
            }
            resolve(userData); // Resolving promise with userData
          },
          (_, error) => {
            reject(error); // Rejecting promise in case of an error
          }
        );
      });
    });
  },
  

  countUserDetails: () => {
    return new Promise((resolve, reject) => {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT COUNT(*) AS userCount FROM tbl_user_login;', 
          [],
          (_, { rows }) => {
            const count = rows.item(0).userCount;
            resolve(count);
          },
          (_, error) => {
            reject(error);
          }
        );
      });
    });
  },
  
};

export default LoginDatabaseService;
