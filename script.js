function analyze() {

    let name = document.getElementById("name").value.trim();
    let education = document.getElementById("education").value;
    let interest = document.getElementById("interest").value;
    let skills = document.getElementById("skills").value.trim();

    if (!name || !education || !interest || !skills) {
        alert("Please fill all details!");
        return;
    }

    let career = "";
    let roadmap = "";

    if (interest === "technology") {
        career = "Web Developer, Software Developer, Cloud Engineer";
        roadmap = "HTML → CSS → JavaScript → React → AWS";
    }

    else if (interest === "business") {
        career = "Business Analyst, Marketing Executive, Business Manager";
        roadmap = "Business Basics → Excel → Communication → Digital Marketing";
    }

    else if (interest === "design") {
        career = "UI/UX Designer, Graphic Designer, Web Designer";
        roadmap = "Design Basics → Figma → UI Design → UX Research";
    }

    else if (interest === "data") {
        career = "Data Analyst, Business Intelligence Analyst, Data Scientist";
        roadmap = "Excel → SQL → Python → Statistics → Power BI";
    }

    let result = document.getElementById("result");

    result.innerHTML = `
        <h3>Welcome, ${name}!</h3>
        <p><b>Education:</b> ${education}</p>
        <p><b>Skills:</b> ${skills}</p>
        <h3>Recommended Careers</h3>
        <p>${career}</p>
        <h3>Learning Roadmap</h3>
        <p>${roadmap}</p>
        <p>These are preliminary rule-based suggestions.</p>
    `;

    result.style.display = "block";
    result.scrollIntoView({behavior: "smooth"});
}
