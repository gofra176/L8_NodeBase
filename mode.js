const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '.env') });

console.log('Текущий режим работы приложения (MODE):', process.env.MODE);

