const getGradient = () =>{
    const color1 = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6,"0");
    const color2 = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6,"0");

    const gradient = `linear-gradient(to right, ${color1}, ${color2})`;

    document.body.style.background = gradient;

    document.getElementById("color-code").innerText = `${color1} => ${color2}`;
};

document.getElementById("btn").addEventListener("click",getGradient);

getGradient()