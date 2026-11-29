#  Weather App

A responsive Weather Application built using **React.js and Material UI**, featuring a clean interface to display weather information based on user input.

🔗 **Live Demo:** [Weather App](https://weather-app-c3vr.onrender.com)

## 📸 Screenshots

### Home Page
![Weather App Home Page](home.png)

### Weather Results
![Weather Results](sunny.png)
![Weather Results](rainy.png)
![Weather Results](cold.png)

##  Features

- Search and view weather information.
- Dynamic weather images based on temperature and humidity.
- Clean and user-friendly Material UI interface.
- Responsive design.

##  How It Works

The application takes weather information and dynamically displays the corresponding weather image based on the temperature and humidity values.

**Weather Image Selection Logic:**

| Condition | Displayed Image |
|---|---|
| Humidity > 80% | 🌧️ Rain |
| Humidity ≤ 80% AND Temperature > 15°C | ☀️ Hot |
| Humidity ≤ 80% AND Temperature ≤ 15°C | ❄️ Cold |

The image selection is implemented using nested ternary operators:

```jsx
<CardMedia
    sx={{ height: 140 }}
    image={
        info.humidity > 80
            ? rainURL
            : info.temp > 15
                ? hotURL
                : coldURL
    }
    title="Weather condition"
/>
```

The humidity condition is checked first. If it is not satisfied, the application checks the temperature to decide which image to display.

##  Tech Stack

- **Frontend:** React.js
- **UI Framework:** Material UI
- **Styling:** CSS
- **Deployment:** Render

##  Live Deployment

[**Weather App – Live Demo**](https://weather-app-c3vr.onrender.com)

##  Author

**Vaishnavi Shetty**

- GitHub: [@shettyvaishnavi1406-oss](https://github.com/shettyvaishnavi1406-oss)
- LinkedIn: [Vaishnavi Shetty](https://www.linkedin.com/in/vaishnavi-shetty-129826395/)

---

⭐ If you find this project interesting, feel free to explore the repository!
