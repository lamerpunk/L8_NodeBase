
const { loadDataAsync } = require("./LoadeData");
const { sortStringsSync } = require("./Sort");
const { createDir, writeFile } = require("./WorkWithFile");
(async () => {
  try {
    const result = await loadDataAsync("https://jsonplaceholder.typicode.com/users");
    if (result.error) throw result.error;

    const users = result.data;
    const names = users.map(u => u.name);
    const sortedNames = sortStringsSync(names, { caseInsensitive: true });

    const emails = users.map(u => u.email);
    const sortedEmails = sortStringsSync(emails, { caseInsensitive: true });
    createDir("users");
    writeFile("users/names.txt", sortedNames.join("\n"));
    writeFile("users/emails.txt", sortedEmails.join("\n"));

    console.log("Данные загружены, отсортированы и записаны");
  } catch (err) {
    console.error("Ошибка:", err.message);
  }
})();
