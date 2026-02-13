const os = require('os');

function printOsInfo() {
  console.log('=== Информация об операционной системе ===');
  console.log(`Платформа: ${os.platform()}`);
  console.log(`Архитектура: ${os.arch()}`);
  console.log(`Свободная память (байт): ${os.freemem()}`);
  console.log(`Всего памяти (байт): ${os.totalmem()}`);
  console.log(`Домашняя директория: ${os.homedir()}`);
  console.log(`Имя хоста: ${os.hostname()}`);
  console.log('Сетевые интерфейсы:');
  console.log(os.networkInterfaces());
}

function hasMoreThan4GbFree() {
  const FOUR_GB = 4 * 1024 * 1024 * 1024;
  const free = os.freemem();
  const result = free > FOUR_GB;
  console.log(
    `Свободная память: ${(free / (1024 * 1024 * 1024)).toFixed(
      2,
    )} GB. Больше 4GB: ${result}`,
  );
  return result;
}

function securePrintOsInfo() {
  const mode = process.env.MODE;
  if (mode === 'admin') {
    printOsInfo();
  } else {
    console.log(
      `Доступ запрещён. Текущий MODE="${mode}". Для просмотра информации об ОС необходим MODE="admin".`,
    );
  }
}

module.exports = {
  printOsInfo,
  hasMoreThan4GbFree,
  securePrintOsInfo,
};

