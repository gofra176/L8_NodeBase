const path = require('path');
const { loadData } = require('./dataLoader');
const { sortStringsIgnoreSpaces } = require('./stringSort');
const {
  createDirAsync,
  writeFileAsync,
} = require('./fileSystem');

async function main() {
  const url = 'https://jsonplaceholder.typicode.com/users';
  const { data: users, isLoading, error } = await loadData(url);

  if (error) {
    console.error('Ошибка при загрузке пользователей:', error);
    return;
  }

  console.log('Данные загружены. isLoading:', isLoading);

  const names = users.map((u) => u.name);
  const sortedNames = sortStringsIgnoreSpaces(names);

  const sortedUsers = sortedNames.map((name) =>
    users.find((u) => u.name === name),
  );

  const emails = sortedUsers.map((u) => u.email);

  const usersDir = path.resolve(__dirname, 'users');
  await createDirAsync(usersDir);

  const namesPath = path.join(usersDir, 'names.txt');
  const emailsPath = path.join(usersDir, 'emails.txt');

  await writeFileAsync(namesPath, sortedNames.join('\n'));
  await writeFileAsync(emailsPath, emails.join('\n'));

  console.log('Файлы users/names.txt и users/emails.txt успешно созданы и заполнены.');
}

main().catch((err) => {
  console.error('Ошибка в use.js:', err);
});

