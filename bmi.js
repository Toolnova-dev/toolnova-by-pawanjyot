function calculateBMI(){

    let height = parseFloat(document.getElementById("height").value);
    let weight = parseFloat(document.getElementById("weight").value);

    if(!height || !weight){
        document.getElementById("result").innerHTML = `
            <h2>⚠️ Invalid Input</h2>
            <p>Please enter both height and weight.</p>
        `;
        return;
    }

    let bmi = weight / ((height / 100) * (height / 100));
    bmi = bmi.toFixed(1);

    let status = "";
    let color = "";
    let tip = "";

    if(bmi < 18.5){
        status = "🟡 Underweight";
        color = "#FACC15";
        tip = "Try eating a balanced, nutrient-rich diet and consult a healthcare professional if needed.";
    }
    else if(bmi < 25){
        status = "🟢 Normal Weight";
        color = "#22C55E";
        tip = "Great! Maintain your healthy lifestyle with balanced food and regular exercise.";
    }
    else if(bmi < 30){
        status = "🟠 Overweight";
        color = "#FB923C";
        tip = "Regular exercise and a healthy diet can help you reach a healthier BMI.";
    }
    else{
        status = "🔴 Obese";
        color = "#EF4444";
        tip = "Consider consulting a healthcare professional for personalized guidance.";
    }

    document.getElementById("result").innerHTML = `
        <h2>Your BMI</h2>

        <h1 style="color:${color};">${bmi}</h1>

        <h3 style="color:${color};margin-bottom:15px;">
            ${status}
        </h3>

        <p>${tip}</p>
    `;
}