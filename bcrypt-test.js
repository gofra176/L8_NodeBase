const bcrypt = require('bcrypt');

const PASSWORDS = Array.from({ length: 13 }, (_, i) => `password_${i + 1}`);
const SALT_ROUNDS = 10;

async function hashPasswordWithTiming(password) {
  const start = Date.now();
  const hash = await bcrypt.hash(password, SALT_ROUNDS);
  const end = Date.now();
  const durationMs = end - start;
  console.log(`Пароль "${password}" зашифрован за ${durationMs} мс`);
  return { password, hash, durationMs };
}

async function main() {
  console.log('=== Старт параллельного шифрования 13 паролей с помощью bcrypt ===');
  const results = await Promise.all(
    PASSWORDS.map((pwd) => hashPasswordWithTiming(pwd)),
  );

  const times = results.map((r) => r.durationMs);
  const max = Math.max(...times);
  const min = Math.min(...times);
  const avg = times.reduce((sum, t) => sum + t, 0) / times.length;

  console.log('\n=== Итоги по времени шифрования ===');
  console.log(`Минимальное время: ${min} мс`);
  console.log(`Максимальное время: ${max} мс`);
  console.log(`Среднее время: ${avg.toFixed(2)} мс`);
}

main().catch((err) => {
  console.error('Ошибка при шифровании паролей:', err);
});

