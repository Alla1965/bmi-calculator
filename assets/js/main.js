    /* ===========Объявление констант===================*/ 

 
  /* ----------------Radio----------------------*/ 
   const radioMetric = document.getElementById("metric");
   const radioImperial = document.getElementById("imperial");

/* ----------------Inputs data----------------------*/



   const heightMetric = document.getElementById("height-metric");
   const weightMetric = document.getElementById("weight-metric");

   const heightImperialFT = document.getElementById("height-imperial-ft");
   const heightImperialIN = document.getElementById("height-imperial-in");
   const weightImperialST = document.getElementById("weight-imperial-st");
   const weightImperialLBS = document.getElementById("weight-imperial-lbs");  
   
   
        const inputs = [
  heightMetric,
  weightMetric,
  heightImperialFT,
  heightImperialIN,
  weightImperialST,
  weightImperialLBS
        ]

/* ----------------radio----------------------*/

    const radios = document.querySelectorAll('input[name="units"]');

    console.log("radios", radios);
    
    
  /* ----------------metric imperial block----------------------*/
    
   const metricBlock = document.querySelector(".metric-form__fields");
   const imperialBlock = document.querySelector(".imperial-form__fields");

   /* ----------------Result value----------------------*/ 
   const resultValue = document.querySelector(".result-value"); 
   const bmiRange = document.getElementById("bmiRange");
     

   /* ==============Объявление переменных==================*/ 
      
     let heightMetricValue = Number(heightMetric.value); 
     let weightMetricValue = Number(weightMetric.value); 
          
     let heightImperialFTValue = Number(heightImperialFT.value); 
     let heightImperialINValue = Number(heightImperialIN.value);
     let weightImperialSTValue = Number(weightImperialST.value);     
     let weightImperialLBSValue = Number(weightImperialLBS.value); 

     let resultValueValue = Number(resultValue.textContent); 
     let bmiRangeValue = bmiRange.textContent; 


      /* ================== FUNCTIONS ================== */

    /* =========Функция переключения классов ========= */

   function toggleUnits() {
    const selectedRadio = document.querySelector('input[name="units"]:checked');
    console.log("selectedRadio=",selectedRadio);
    
    if (!selectedRadio) return;

     const selected = selectedRadio.value;
     console.log("selected", selected);
     

     metricBlock.classList.toggle("hidden", selected !== "metric");
     imperialBlock.classList.toggle("hidden", selected !== "imperial");

}
/* =========Функция вычисления  bmi========= */

function calculateBMI() {
  const selected = document.querySelector('input[name="units"]:checked').value;

  let bmi;
  let range;

  if (selected === "metric") {
    const height = Number(heightMetric.value) / 100; // см → м
    const weight = Number(weightMetric.value);

    if (height<=0 ||weight<=0) return;

    bmi = weight / (height * height);
     range = getHealthyWeightRangeMetric(heightMetric.value);

      bmiRange.textContent = `${range.min}kg - ${range.max}kg`;
  } else {
    const ft = Number(heightImperialFT.value);
    const inch = Number(heightImperialIN.value);
    const st = Number(weightImperialST.value);
    const lbs = Number(weightImperialLBS.value);

 const totalInches = ft * 12 + inch;
    const totalLbs = st * 14 + lbs;

    if (totalInches <= 0 || totalLbs <= 0) return;

    

    bmi = (totalLbs * 703) / (totalInches * totalInches);

     range = getHealthyWeightRangeImperial(totalInches);
    bmiRange.textContent = `${range.min}lbs - ${range.max}lbs`;
  }

  resultValue.textContent = bmi.toFixed(1);
updateResultText(bmi);
   }

function getHealthyWeightRangeMetric(heightCm) {
  const heightM = heightCm / 100;

  const min = 18.5 * (heightM * heightM);
  const max = 24.9 * (heightM * heightM);

  return {
    min: min.toFixed(1),
    max: max.toFixed(1)
  };
}

function getHealthyWeightRangeImperial(totalInches) {
  const min = (18.5 * totalInches * totalInches) / 703;
  const max = (24.9 * totalInches * totalInches) / 703;

  return {
    min: min.toFixed(1),
    max: max.toFixed(1)
  };
}

function updateResultText(bmi) {
  const categoryElement = document.getElementById("bmiCategory");

  const category = getBMICategory(bmi);

  categoryElement.textContent = category;
}

function getBMICategory(bmi) {
  if (bmi < 18.5) return "underweight";
  if (bmi < 25) return "a healthy weight";
  if (bmi < 30) return "overweight";
  return "obese";
}

    /* ================== INIT ================== */

    /*===========Чтение введенных значений=======*/

    inputs.forEach(input => {
      // console.log(input);
      
  input.addEventListener("input", (e) => {
   const value = Number(e.target.value);
    console.log(e.target.id, value);
    calculateBMI();
    
  });
});

  radios.forEach(radio => {
      radio.addEventListener("change", (e) => {
    toggleUnits();
    calculateBMI();
    console.log("Выбрано:", e.target.value);
  });
  });


toggleUnits(); // инициализация при загрузке
calculateBMI();