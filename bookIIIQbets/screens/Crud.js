import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase({ name: 'Blogic.db' });
import { fetchLocalStoredDataCount } from './SaveCrud';
export const createTable = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS accounts1 (
        id INTEGER PRIMARY KEY,
        AccountNo TEXT,
        AccountType TEXT,
        Name TEXT,
        PreviousBalance TEXT,
        OpenDate TEXT,
        Mobile TEXT,
        AgentName TEXT
      );`
    );
  });
};
export const fetchDataAndInsertIntoDB = async () => {
  try {
    const response = await fetch('http://103.180.163.159/accounts-list/sadashiv903');
    const data = await response.json();
    console.log("data length=", data.length);
    
    let successfulInsertions = 0;
    let localStoredDataCount = await fetchLocalStoredDataCount();
    
    if (localStoredDataCount === 0) {
      deleteAllRows();
      db.transaction(tx => {
        data.forEach(account => {
          tx.executeSql(
            `INSERT INTO accounts1 (id, AccountNo, AccountType, Name, PreviousBalance, OpenDate, Mobile, AgentName)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [account.id, account.AccountNo, account.AccountType, account.Name, account.PreviousBalance, account.OpenDate, account.Mobile, account.AgentName],
            (_, { rowsAffected }) => {
              if (rowsAffected > 0) {
                successfulInsertions++;
                console.log('successfulInsertions =', successfulInsertions);
              } else {
                console.log('Failed to insert data');
              }
            },
            error => {
              console.error('Error inserting data:', error);
            }
          );
        });
      });
      alert('Data Downloaded Successfully');
    } else {
      alert("Please sync the data before download");
    }
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};



export const fetchDataFromDB = (setApiData) => {
  const db = SQLite.openDatabase({ name: 'Blogic.db' });
  createTable();
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM accounts1;',
      [],
      (_, { rows }) => {
        const accountDataArray = [];
        for (let i = 0; i < rows.length; i++) {
          accountDataArray.push(rows.item(i));
        }
        setApiData(accountDataArray); 
        setLoading(false); 
      },
      error => {
        console.error('Error fetching data:', error);
        setLoading(false); 
      }
    );
  });
};


export const fetchDatafromDownloadDb = () => {
  return new Promise((resolve, reject) => {
    const db = SQLite.openDatabase({ name: 'Blogic.db' });

    db.transaction(tx => {
      tx.executeSql(
        `SELECT * FROM accounts1`,
        [],
        (_, { rows }) => {
          const savedDataArray = [];
          for (let i = 0; i < rows.length; i++) {
            savedDataArray.push(rows.item(i));
          }
          resolve(savedDataArray); 
        },
        error => {
          reject(error); 
        }
      );
    });
  });
};

export const deleteAllRows = () => {
  const db = SQLite.openDatabase({ name: 'Blogic.db' });

  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM accounts1;',
      [],
      () => {
        console.log('All rows deleted successfully');
      },
      error => {
        console.error('Error deleting rows:', error);
      }
    );
  });
};
