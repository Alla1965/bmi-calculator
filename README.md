# BMI Calculator

[**Try the live calculator ↗**](https://alla1965.github.io/bmi-calculator/) · [View source](https://github.com/Alla1965/bmi-calculator)

A responsive calculator that lets visitors enter their height and weight in familiar units and see their body mass index (BMI) as they type. The result includes a category and a weight range based on the entered height.

[![BMI Calculator design preview. Click to open the live app.](https://alla1965.github.io/bmi-calculator/preview.jpg)](https://alla1965.github.io/bmi-calculator/)

## Try it in 30 seconds

1. Select **Metric** and enter **170 cm** and **65 kg**. The calculator displays a BMI of **22.5**.
2. Change the weight to **70 kg**. The result updates to **24.2** without a page reload.
3. Switch to **Imperial** to see the form adapt to feet, inches, stones, and pounds.

## My contribution

I built the frontend from a [Frontend Mentor](https://www.frontendmentor.io/) design. My work covered the responsive layout, form interactions, calculation logic, and deployment on GitHub Pages.

- **Responsive layout.** I used CSS media queries to adapt the calculator and supporting content to phone, tablet, and desktop screens.
- **Unit selection.** I built separate input groups for metric and imperial measurements so visitors can enter values without converting them first.
- **Live results.** I used JavaScript to update the BMI, category, and weight range together as visitors edit the form.

## Technical overview

The calculator runs entirely in the browser using HTML, CSS, and vanilla JavaScript. It requires no backend, database, or build step, so it can run on static hosting.

| Source | Purpose |
| --- | --- |
| [index.html](./index.html) | Page structure, form controls, and result display |
| [assets/css](./assets/css) | Typography, layout, and responsive styles |
| [assets/js/main.js](./assets/js/main.js) | Input handling, unit selection, and calculations |

## Run locally

[Download the source ZIP](https://github.com/Alla1965/bmi-calculator/archive/refs/heads/main.zip), extract it, and open `index.html` in a browser. Keep the `assets` folder alongside `index.html`.

---

**Frontend development by [Alla1965](https://github.com/Alla1965)** · [Explore more projects](https://github.com/Alla1965?tab=repositories)
