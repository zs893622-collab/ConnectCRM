
function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function deleteData(key, id) {
    const data = getData(key);
    const updatedData = data.filter(item => item.id !== id);
    saveData(key, updatedData);
    return updatedData;
}
