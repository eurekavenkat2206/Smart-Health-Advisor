/* ================================
   Smart Health Adviser - Combined JS
=================================*/

/* ===== Welcome Page ===== */
document.addEventListener("DOMContentLoaded", () => {
  const welcomeContinueBtn = document.getElementById("welcomeContinueBtn");
  const welcomeNameInput = document.getElementById("welcomeName");

  if (welcomeContinueBtn && welcomeNameInput) {
    welcomeContinueBtn.addEventListener("click", () => {
      const name = welcomeNameInput.value.trim();
      if (!name) {
        alert("Please enter your name to continue.");
        return;
      }
      localStorage.setItem("userName", name);
      window.location.href = "/personal"; // redirect to personal details page
    });
  }
});

/* ===== Personal Details Page ===== */
document.addEventListener("DOMContentLoaded", () => {
  const personalForm = document.getElementById("personalForm");
  if (personalForm) {
    personalForm.addEventListener("submit", (e) => {
      const age = personalForm.querySelector("input[name='age']").value.trim();
      const gender = personalForm.querySelector("select[name='gender']").value;

      if (!age || !gender) {
        e.preventDefault();
        alert("Please enter your age and select your gender.");
      } else {
        localStorage.setItem("userAge", age);
        localStorage.setItem("userGender", gender);

        // Redirect to appropriate body map page
        if (gender === "Male") {
          window.location.href = "/male"; // your male.html route
        } else {
          window.location.href = "/female"; // your female.html route
        }
      }
    });
  }
});

/* ===== Body Map Pages (Male & Female) ===== */

// Elements
const symptomInput = document.getElementById("symptomBar");
const addSymptomBtn = document.getElementById("addSymptomBtn");
const selectedSymptomsList = document.getElementById("selected-symptoms");
const symptomInputsDiv = document.getElementById("symptomInputs"); 
const bodyMapImage = document.getElementById("body-map-image");
const bodyMapForm = document.getElementById("bodyMapForm");

// ===== Helper: Add Symptom =====
function addSymptom(symptom) {
  if (!symptom || !symptom.trim()) return;

  // Check for duplicates
  const duplicateVisible = Array.from(selectedSymptomsList.children).some(
    li => li.textContent.toLowerCase() === symptom.toLowerCase()
  );
  if (duplicateVisible) return;

  // Add visible
  const li = document.createElement("li");
  li.textContent = symptom;
  selectedSymptomsList.appendChild(li);

  // Add hidden inputs if form exists
  if (symptomInputsDiv && bodyMapForm) {
    const duplicateHidden = Array.from(symptomInputsDiv.children).some(
      i => i.value.toLowerCase() === symptom.toLowerCase()
    );
    if (!duplicateHidden) {
      const hiddenInput = document.createElement("input");
      hiddenInput.type = "hidden";
      hiddenInput.name = "symptoms";
      hiddenInput.value = symptom;
      symptomInputsDiv.appendChild(hiddenInput);
    }
  }
}

// ===== Add Symptom Button =====
if (addSymptomBtn) {
  addSymptomBtn.addEventListener("click", () => {
    addSymptom(symptomInput.value.trim());
    symptomInput.value = "";
  });
}

// ===== Add Symptom by Body Map Click =====
if (bodyMapImage) {
  bodyMapImage.addEventListener("click", (e) => {
    const rect = bodyMapImage.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    let part = "";
    if (y < 15) part = "Head";
    else if (y >= 15 && y < 35 && x < 30) part = "Left Arm";
    else if (y >= 15 && y < 35 && x >= 70) part = "Right Arm";
    else if (y >= 15 && y < 40) part = "Chest";
    else if (y >= 40 && y < 60) part = "Stomach";
    else if (y >= 60 && y < 80 && x < 50) part = "Left Leg";
    else if (y >= 60 && y < 80 && x >= 50) part = "Right Leg";
    else if (y >= 80 && x < 50) part = "Left Foot";
    else if (y >= 80 && x >= 50) part = "Right Foot";

    addSymptom(part);
  });
}

// ===== Continue Button (Submit Symptoms + Age/Gender) =====
const continueBtn = document.querySelector(".right-column .continue-btn");
if (continueBtn) {
  continueBtn.addEventListener("click", () => {
    const form = document.createElement("form");
    form.method = "POST";
    form.action = "/result";

    const ageInput = document.createElement("input");
    ageInput.type = "hidden";
    ageInput.name = "age";
    ageInput.value = localStorage.getItem("userAge") || "";
    form.appendChild(ageInput);

    const genderInput = document.createElement("input");
    genderInput.type = "hidden";
    genderInput.name = "gender";
    genderInput.value = localStorage.getItem("userGender") || "";
    form.appendChild(genderInput);

    selectedSymptomsList.querySelectorAll("li").forEach(li => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = "symptoms";
      input.value = li.textContent;
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
  });
}

/* ===== Result Page ===== */
document.addEventListener("DOMContentLoaded", () => {
  const resultContainer = document.getElementById("resultContainer");
  if (resultContainer) {
    // Fetch stored data
    const name = localStorage.getItem("userName") || "User";
    const age = localStorage.getItem("userAge") || "";
    const gender = localStorage.getItem("userGender") || "";

    // Show results if backend sends them (Flask will inject data)
    const results = document.getElementById("resultsData");
    if (results) {
      resultContainer.innerHTML = `
        <h2>Hello, ${name}</h2>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Gender:</strong> ${gender}</p>
        <h3>Your Possible Conditions:</h3>
        ${results.innerHTML}
      `;
    }
  }
});
