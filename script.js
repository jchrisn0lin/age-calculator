const btnEl = document.getElementById("btn");
const birthdayEl = document.getElementById("birthday");
const resultEl = document.getElementById("result");

function calculateAge() {
    const birthdayValue = birthdayEl.value;
    const currentDate = new Date();
    const birthdayDate = new Date(birthdayValue);

    let age = getAge(birthdayValue);
 
    // let day = currentDate.getDay() - birthdayDate.getDay();
    // let month = currentDate.getMonth() - birthdayDate.getMonth();
    // let year = currentDate.getFullYear() - birthdayDate.getFullYear();

    if(birthdayValue === "") {
        alert("Please enter your date of birth");
    } else if ((age < 0) || (birthdayDate > currentDate)) {
        resultEl.innerText = "You are not born yet... \nGo back to the future, you fool !";
    } else {
        console.log(age);
        resultEl.innerText = `You are ${age} ${age > 1 ? "years" : "year"} old !`;
    }
}

function getAge(birthdayValue) {
    const currentDate = new Date();
    const birthdayDate = new Date(birthdayValue);

    let year = currentDate.getFullYear() - birthdayDate.getFullYear();
    let month = currentDate.getMonth() - birthdayDate.getMonth();
    
    if(month < 0 || (month === 0 && currentDate.getDate() < birthdayDate.getDate())) {
        year--;
    }

    return(year)
}

btnEl.addEventListener("click", calculateAge);







