import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase({ name: 'BlogicDb.db' });

export default db;
