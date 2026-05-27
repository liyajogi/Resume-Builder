function generateResume() {

    let name = document.getElementById("name").value;

    let skills = document.getElementById("skills").value;

    let education = document.getElementById("education").value;

    let resume = `
        <h2>${name}</h2>
        <p><b>Skills:</b> ${skills}</p>
        <p><b>Education:</b> ${education}</p>
    `;

    document.getElementById("resumeOutput").innerHTML = resume;
}