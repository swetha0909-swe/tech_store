// ================================
// Theme Button
// ================================

const themeBtn = document.getElementById("themeBtn");

// ================================
// Load Saved Theme
// ================================

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "light"){

    document.body.classList.add("light-mode");

    if(themeBtn){

        themeBtn.textContent = "☀️";

    }

}
else{

    if(themeBtn){

        themeBtn.textContent = "🌙";

    }

}

// ================================
// Toggle Theme
// ================================

if(themeBtn){

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){

        localStorage.setItem("theme","light");

        themeBtn.textContent="☀️";

    }

    else{

        localStorage.setItem("theme","dark");

        themeBtn.textContent="🌙";

    }

});

}