let timer;
function calculateAge() {

    let dob = document.getElementById("dob").value;

    if (!dob) {
        document.getElementById("result").innerHTML =
        "⚠️ Please select your Date of Birth";
        return;
clearInterval(timer);

timer = setInterval(() => {

    let now = new Date();
    let diff = now - birthDate;

    let totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    let totalHours = Math.floor(diff / (1000 * 60 * 60));
    let totalMinutes = Math.floor(diff / (1000 * 60));
    let totalSeconds = Math.floor(diff / 1000);

    document.getElementById("totalDays").innerHTML =
        totalDays.toLocaleString();

    document.getElementById("totalHours").innerHTML =
        totalHours.toLocaleString();

    document.getElementById("totalMinutes").innerHTML =
        totalMinutes.toLocaleString();

    document.getElementById("totalSeconds").innerHTML =
        totalSeconds.toLocaleString();

},1000);
    }

    let birthDate = new Date(dob);
    let today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;

        let lastMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();

        days += lastMonth;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("result").innerHTML = `
        <h2>🎉 Age Calculated Successfully</h2>

        <div class="age-box">
            <div class="age-item">
                <span>${years}</span>
                <small>Years</small>
            </div>

            <div class="age-item">
                <span>${months}</span>
                <small>Months</small>
            </div>

            <div class="age-item">
                <span>${days}</span>
                <small>Days</small>
            </div>
        </div>
    `;

    // Show Extra Cards
    document.getElementById("extraInfo").style.display = "grid";

    // Total Time
    let diff = today - birthDate;

    let totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    let totalHours = Math.floor(diff / (1000 * 60 * 60));
    let totalMinutes = Math.floor(diff / (1000 * 60));
    let totalSeconds = Math.floor(diff / 1000);

    // Next Birthday
    let nextBirthday = new Date(
        today.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
    );

    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    let daysLeft = Math.ceil(
        (nextBirthday - today) / (1000 * 60 * 60 * 24)
    );

    document.getElementById("birthdayLeft").innerHTML = daysLeft + " Days";
    document.getElementById("totalDays").innerHTML = totalDays.toLocaleString();
    document.getElementById("totalHours").innerHTML = totalHours.toLocaleString();
    document.getElementById("totalMinutes").innerHTML = totalMinutes.toLocaleString();
    document.getElementById("totalSeconds").innerHTML = totalSeconds.toLocaleString();

}