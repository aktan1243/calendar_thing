document.addEventListener("DOMContentLoaded", () => {
    const gpaCalculator = document.getElementById("gpa-calculator");
    const courseList = document.getElementById("course-list");
    const addCourseBtn = document.getElementById("add-course-btn");
    const calculateBtn = document.getElementById("calculate-btn");
    const gpaOutput = document.getElementById("gpa-output");
    const gpaMode = document.getElementById("gpa-mode");
    const gpaTypeText = document.getElementById("gpa-type-text");

    function updateModeAndCalculate() {
        const isWeighted = gpaMode.value === "weighted";

        // Show or hide the On-Level/Honors/AP dropdowns across all rows
        gpaCalculator.classList.toggle("weighted-mode", isWeighted);

        // Update the heading text
        gpaTypeText.textContent = isWeighted ? "Weighted GPA" : "Unweighted GPA";

        // Calculate GPA
        const rows = document.querySelectorAll(".course-row");
        let totalQualityPoints = 0;
        let totalCredits = 0;

        rows.forEach((row) => {
            const gradeValue = row.querySelector(".grade-select").value;
            const weightBump = parseFloat(row.querySelector(".level-select").value);
            const creditValue = parseFloat(row.querySelector(".credit-select").value);

            if (gradeValue !== "") {
                const points = parseFloat(gradeValue);
                const finalPoints = (isWeighted && points >= 2.0) ? points + weightBump : points;
                totalQualityPoints += finalPoints * creditValue;
                totalCredits += creditValue;
            }
        });

        if (totalCredits === 0) {
            gpaOutput.textContent = "0.00";
            return;
        }

        const finalGPA = totalQualityPoints / totalCredits;
        gpaOutput.textContent = finalGPA.toFixed(2);
    }

    addCourseBtn.addEventListener("click", () => {
        const newRow = document.createElement("div");
        newRow.classList.add("course-row");

        newRow.innerHTML = `
            <input type="text" placeholder="Class Name (e.g. Hon Precalc)" class="class-name">
            
            <select class="level-select">
                <option value="0.0" selected>On-Level</option>
                <option value="1.0">Honors</option>
                <option value="1.0">AP</option>
            </select>

            <select class="grade-select">
                <option value="">-- Grade --</option>
                <option value="4.0">A (89.5 - 100)</option>
                <option value="3.0">B (79.5 - 89.4)</option>
                <option value="2.0">C (69.5 - 79.4)</option>
                <option value="1.0">D (59.5 - 69.4)</option>
                <option value="0.0">E (59.4 &amp; below)</option>
            </select>

            <select class="credit-select">
                <option value="1.0" selected>1.0 Credit (Full Year)</option>
                <option value="0.5">0.5 Credit (Semester)</option>
            </select>

            <button type="button" class="remove-btn">X</button>
        `;

        courseList.appendChild(newRow);
    });

    courseList.addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-btn")) {
            const allRows = document.querySelectorAll(".course-row");
            if (allRows.length > 1) {
                e.target.parentElement.remove();
            } else {
                const row = allRows[0];
                row.querySelector(".class-name").value = "";
                row.querySelector(".level-select").value = "0.0";
                row.querySelector(".grade-select").value = "";
                row.querySelector(".credit-select").value = "1.0";
                gpaOutput.textContent = "0.00";
            }
        }
    });

    calculateBtn.addEventListener("click", updateModeAndCalculate);
    gpaMode.addEventListener("change", updateModeAndCalculate);
});
