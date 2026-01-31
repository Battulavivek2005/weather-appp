async function getWeather() {
  const city = document.getElementById("city").value.trim();
  const apiKey = "29409a7dbbac1bc1aa4a69aa866f41f7"; // 🔴 MUST BE REAL

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    console.log("API RESPONSE:", data); // 🔍 VERY IMPORTANT

    // ❌ API error (city not found / key issue)
    if (res.status !== 200) {
      alert(data.message || "Weather not found");
      return;
    }

    // ✅ Success
    document.getElementById("name").innerText = data.name;
    document.getElementById("temp").innerText = data.main.temp + " °C";
    document.getElementById("desc").innerText = data.weather[0].description;

  } catch (error) {
    alert("Error fetching weather data");
    console.error("FETCH ERROR:", error);
  }
}
