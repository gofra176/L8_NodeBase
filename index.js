const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '.env') });

const { NAME, SURNAME, GROUP, LIST_NUMBER, MODE } = process.env;

console.log('=== Информация о студенте из .env ===');
console.log(`Имя: ${NAME}`);
console.log(`Фамилия: ${SURNAME}`);
console.log(`Группа: ${GROUP}`);
console.log(`Номер по списку: ${LIST_NUMBER}`);
console.log(`Режим доступа MODE: ${MODE}`);

