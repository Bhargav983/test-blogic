
import db from '../utils/DbConfig';
import { SAVED_DATA_TABLE } from '../utils/TableConstants';
// Function to create a table
export const createSaveTable = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS ${SAVED_DATA_TABLE} (
        id INTEGER PRIMARY KEY,
        AccountNo INTEGER,
        AccountType TEXT,
        Name TEXT,
        PreviousBalance INTEGER,
        PresentBalance INTEGER,
        OpenDate TEXT,
        Today TEXT,
        AgentName TEXT,
        Mobile TEXT,
        Time TEXT,
        Recieved INTEGER,
        sync_status INTEGER DEFAULT 0 
      );`
    );
  });
};

// Function to insert data into the table
export const insertToSaveData = (data) => {
  return new Promise((resolve, reject) => {
    createSaveTable();
    db.transaction(tx => {
      tx.executeSql(
        `INSERT INTO ${SAVED_DATA_TABLE} (AccountNo, AccountType, Name, PreviousBalance, PresentBalance, OpenDate, Today, AgentName, Mobile, Time, Recieved, sync_status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.AccountNo,
          data.AccountType,
          data.Name,
          data.PreviousBalance,
          data.PresentBalance,
          data.OpenDate,
          data.Today,
          data.AgentName,
          data.Mobile,
          data.Time,
          data.Recieved,
          1 // Set sync_status column to 1 for all entries
        ],
        (_, { rowsAffected }) => {
          if (rowsAffected > 0) {
            console.log('Data inserted successfully');
            resolve(true); // Resolve with true if insertion is successful
          } else {
            console.log('Failed to insert data');
            resolve(false); // Resolve with false if insertion fails
          }
        },
        error => {
          console.error('Error inserting data:', error);
          reject(error); // Reject with the error if an error occurs during insertion
        }
      );
    });
  });
};

  

// Function to fetch all data from the table
export const fetchAllSavedData = () => {
    return new Promise((resolve, reject) => {
      createSaveTable();
      db.transaction(tx => {
        tx.executeSql(
          `SELECT * FROM ${SAVED_DATA_TABLE}`,
          [],
          (_, { rows }) => {
            console.log("rows length =",rows.length)
            const savedDataArray = [];
            for (let i = 0; i < rows.length; i++) {
              savedDataArray.push(rows.item(i));
            }
            resolve(savedDataArray); // Resolve with the retrieved data array
          },
          error => {
            reject(error); // Reject with the error if an error occurs during fetching
          }
        );
      });
    });
  };
export const fetchLocalStoredData = () => {
    return new Promise((resolve, reject) => {
      createSaveTable();
      db.transaction(tx => {
        tx.executeSql(
          `SELECT * FROM ${SAVED_DATA_TABLE} where sync_status=1`,
          [],
          (_, { rows }) => {
            console.log("rows length =",rows.length)
            const savedDataArray = [];
            for (let i = 0; i < rows.length; i++) {
              savedDataArray.push(rows.item(i));
            }
            resolve(savedDataArray); // Resolve with the retrieved data array
          },
          error => {
            reject(error); // Reject with the error if an error occurs during fetching
          }
        );
      });
    });
  };

  export const fetchLocalStoredDataCount = () => {
    return new Promise((resolve, reject) => {
      createSaveTable();
      db.transaction(tx => {
        tx.executeSql(
          `SELECT COUNT(*) AS count FROM ${SAVED_DATA_TABLE} where sync_status=1`,
          [],
          (_, { rows }) => {
            const rowCount = rows.item(0).count; // Retrieve the count from the first row
            resolve(rowCount); // Resolve with the count of rows
          },
          error => {
            reject(error); // Reject with the error if an error occurs during fetching
          }
        );
      });
    });
  };
  
// Function to delete data from the table by ID
export const deleteSavedData = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `DELETE FROM ${SAVED_DATA_TABLE} `,
        (_, { rowsAffected }) => {
          if (rowsAffected > 0) {
            console.log('Data deleted successfully');
            resolve(true);
          } else {
            console.log('Failed to delete data');
            resolve(false);
          }
        },
        error => {
          reject(error);
        }
      );
    });
  });
};


export const fetchAccountDetails = async (smsValue, AccountNo, agentUserName, PresentBalance, setBodySMS, firstName, bank, Name, AccountType, Recieved) => {
  var msg = "Message";

  if (smsValue === "report") {
    db.transaction(tx => {
      tx.executeSql(
        `SELECT * FROM ${SAVED_DATA_TABLE} WHERE AccountNo = ? AND AgentName = ? AND PresentBalance = ?`,
        [AccountNo, agentUserName, PresentBalance],
        (_, { rows }) => {
          let data_filter2 = [];
            for (let i = 0; i < rows.length; i++) {
              data_filter2.push(rows.item(i));
            }
          console.log('report data_filter', data_filter2);

          msg = "Dear " + Name + ", Bank : " + bank + ", your Account type: " + AccountType + ", A/C No:" + AccountNo + " Credited Rs:" + Recieved + " Successfully. Your Present Balance is Rs: " + PresentBalance
            + ", Reciept No: " + data_filter2[0].id + ". Thank you, Agent " + firstName;
          setBodySMS(msg);
        },
        error => {
          console.error(error);
        }
      );
    });
  } else {
    try {
      db.transaction(tx => {
        tx.executeSql(
          `SELECT * FROM ${SAVED_DATA_TABLE} WHERE AccountNo = ? AND AgentName = ?`,
          [AccountNo, agentUserName],
          (_, { rows }) => {
            let data_filter1 = [];
            for (let i = 0; i < rows.length; i++) {
              data_filter1.push(rows.item(i));
            }
            const len = data_filter1.length;
            if (len > 0 && data_filter1[len - 1]['AgentName'] === agentUserName) {
              msg = "Dear " + Name + ", Bank : " + bank + ", your Account type: " + AccountType + ", A/C No:" + AccountNo + " Credited Rs:" + Recieved + " Successfully. Your Present Balance is Rs: " + PresentBalance
                + ", Reciept No: " + data_filter1[len - 1].id + ". Thank you, Agent: " + firstName;
              setBodySMS(msg);
            }
          },
          error => {
            console.error(error);
          }
        );
      });
    } catch (e) {
      console.error(e);
    }
  }
};

export const updateSyncStatus = (data) => {
  // Extract AccountNo and PresentBalance from the data object
  const { AccountNo, PresentBalance } = data;

  return new Promise((resolve, reject) => {
    createSaveTable();
    db.transaction(tx => {
      tx.executeSql(
        `UPDATE ${SAVED_DATA_TABLE} SET
         sync_status = ?
         WHERE AccountNo = ? AND PresentBalance = ?`, // Update based on AccountNo and PresentBalance
        [
          2, // New value for sync_status
          AccountNo, // AccountNo to identify the row to be updated
          PresentBalance // PresentBalance to identify the row to be updated
        ],
        (_, { rowsAffected }) => {
          if (rowsAffected > 0) {
            console.log('Sync status updated successfully');
            resolve(true); // Resolve with true if update is successful
          } else {
            console.log('Failed to update sync status');
            resolve(false); // Resolve with false if update fails
          }
        },
        error => {
          console.error('Error updating sync status:', error);
          reject(error); // Reject with the error if an error occurs during update
        }
      );
    });
  });
};

