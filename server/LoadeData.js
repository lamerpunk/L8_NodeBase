const fetch = require("node-fetch"); 

async function loadDataAsync(url) {
  const state = { data: [], isLoading: true, error: null };

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Ошибка загрузки: ${response.status}`);
    const json = await response.json();
    state.data = json;
  } catch (err) {
    console.error("Ошибка загрузки:", err); // Покажет причину
    state.error = err;
  }

  state.isLoading = false;
  return state;
}

module.exports = { loadDataAsync };

async function loadDataAsync(url) {
  const state = { data: [], isLoading: true, error: null };

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Ошибка загрузки");
    const json = await response.json();
    state.data = json;
    state.isLoading = false;
  } catch (err) {
    state.error = err;
    state.isLoading = false;
  }

  return state;
}


function loadDataSync() {
  const state = { data: [], isLoading: true, error: null };

  try {
    const json = [
      { id: 1, title: "Test post" },
      { id: 2, title: "Another post" }
    ];
    state.data = json;
    state.isLoading = false;
  } catch (err) {
    state.error = err;
    state.isLoading = false;
  }

  return state;
}
module.exports = { loadDataAsync, loadDataSync };