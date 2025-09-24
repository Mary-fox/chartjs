import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
} from "@mui/material";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const cities = {
  Berlin: { lat: 52.52, lon: 13.41, name: "Берлин" },
  Mauritius: { lat: -20.16194, lon: 57.49889, name: "Маврикий" },
};

const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState("Berlin");
 
  useEffect(() => {
    const { lat, lon } = cities[city];
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
    )
      .then((res) => res.json())
      .then((data) => setWeatherData(data.daily));
  }, [city]);

  if (!weatherData) return <Box style={{ padding: 20 }}>Загрузка данных...</Box>;

  const labels = weatherData.time;
  const maxTemp = weatherData.temperature_2m_max;
  const minTemp = weatherData.temperature_2m_min;

  const lineData = {
    labels,
    datasets: [
      {
        label: "Макс. температура",
        data: maxTemp,
        borderColor: "rgba(255, 99, 132, 1)",
        backgroundColor: "rgba(255, 99, 132, 0.2)",
      },
      {
        label: "Мин. температура",
        data: minTemp,
        borderColor: "rgba(54, 162, 235, 1)",
        backgroundColor: "rgba(54, 162, 235, 0.2)",
      },
    ],
  };

  const barData = {
    labels,
    datasets: [
      {
        label: "Макс. температура",
        data: maxTemp,
        backgroundColor: "rgba(255, 206, 86, 0.6)",
      },
      {
        label: "Мин. температура",
        data: minTemp,
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  const pieData = {
    labels: ["Максимальное среднее", "Минимальное среднее"],
    datasets: [
      {
        data: [
          maxTemp.reduce((a, b) => a + b, 0) / maxTemp.length,
          minTemp.reduce((a, b) => a + b, 0) / minTemp.length,
        ],
        backgroundColor: ["rgba(255, 99, 132, 0.6)", "rgba(54, 162, 235, 0.6)"],
        borderColor: ["rgba(255, 99, 132, 1)", "rgba(54, 162, 235, 1)"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Погода 
          </Typography>
          <FormControl sx={{ minWidth: 150, background: "white", borderRadius: 1 }}>
            <InputLabel id="city-select-label">Город</InputLabel>
            <Select
              labelId="city-select-label"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              {Object.keys(cities).map((key) => (
                <MenuItem key={key} value={key}>
                   {cities[key].name} 
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Toolbar>
      </AppBar>

      <Container sx={{ marginTop: 4 }}>
        <Card sx={{ marginBottom: 3 }}>
          <CardContent>
       <Typography variant="h6">Динамика температур</Typography>
            <Line data={lineData} />
          </CardContent>
        </Card>

        <Card sx={{ marginBottom: 3 }}>
          <CardContent>
  <Typography variant="h6">Сравнение максимумов и минимумов</Typography>
            <Bar data={barData} />
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6">Круговая диаграмма</Typography>
            <Pie data={pieData} />
          </CardContent>
        </Card>
      </Container>
    </>
  );
}

export default Weather;
