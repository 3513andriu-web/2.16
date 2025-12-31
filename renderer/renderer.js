document.getElementById("btn").onclick = async () => {
  const data = await window.api.ping();
  document.getElementById("out").textContent =
    JSON.stringify(data, null, 2);
};
