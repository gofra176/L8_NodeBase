async function loadData(url) {
  let isLoading = true;
  let data = [];
  let error = null;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    data = await response.json();
  } catch (err) {
    error = err;
  } finally {
    // К моменту возврата данных загрузка уже завершена
    isLoading = false;
  }

  return { data, isLoading, error };
}

module.exports = {
  loadData,
};

