let data = document.getElementById("data");
document.getElementById("show").onclick = function() {
    const radioBtn = document.getElementById("radio2");
    const label1 = document.getElementById("label1");
    if (radioBtn.checked) {
        label1.innerHTML = 'a = <input type="number" id="input1" min=0 max=200>';
        document.getElementById('img1').src = './images/2.png';
    } else {
        label1.innerHTML = 'c = <input type="number" id="input1" min=0 max=200>';
        document.getElementById('img1').src = './images/1.png';
    }
};
data.elements['clear'].onclick = function() {
    data.elements['input1'].value = '';
    data.elements['input1'].classList.remove('error');

    data.elements['input2'].value = '';
    data.elements['input2'].classList.remove('error');

    data.elements['task1'].checked = false;
    data.elements['task2'].checked = false;
    data.elements['task3'].checked = false;

    document.getElementById('output').innerHTML = '';
    document.getElementById('search').classList.remove('error-text');
}
let isError = false;

data.elements['calculate'].onclick = function() {
    isError = false;
    if (document.getElementById("radio1").checked) {
        calculate1();
    } else {
        calculate2();
    }
}
function calculate1() {
    let output = document.getElementById('output');
    output.innerHTML = "<p>Результат:</p>";
    let newElement1 = document.createElement('p');
    let newElement2 = document.createElement('p');
    let newElement3 = document.createElement('p');
    let c = data.elements['input1'].value;
    if (Number(c) <= 0 || isNaN(c)) {
       data.elements['input1'].classList.add("error");
        isError = true;
    }
    let alpha = data.elements['input2'].value;
    if (Number(alpha) <= 0 || Number(alpha) >= 90 || isNaN(alpha)) {
        data.elements['input2'].classList.add("error");
        isError = true;
    }
    if ( !(data.elements['task1'].checked || data.elements['task2'].checked || data.elements['task3'].checked) ) {
        document.getElementById('search').classList.add("error-text");
        isError = true;
    }
    if (isError == false) {
        let radius = c / 2;
        let S = 0.25 * (c ** 2) * Math.sin(2 * alpha);
        let beta = 90 - alpha;
        if (data.elements['task1'].checked) {
            newElement1.innerHTML = "beta = " + beta;
            output.appendChild(newElement1);
        }
        if (data.elements['task2'].checked) {
            newElement2.innerHTML = "radius = " + radius;
            output.appendChild(newElement2);
        }
        if (data.elements['task3'].checked) {
            newElement3.innerHTML = "S = " + S;
            output.appendChild(newElement3); 
        }
    }
    return true;
}

function calculate2() {
    let output = document.getElementById('output');
    let newElement1 = document.createElement('p');
    let newElement2 = document.createElement('p');
    let newElement3 = document.createElement('p');

    let a = data.elements['input1'].value;
    let alpha = data.elements['input2'].value;
    if (Number(a) <= 0 || isNaN(a)) {
        data.elements['input1'].classList.add("error");
        isError = true;
    }
    if (Number(alpha) <= 0 || Number(alpha) >= 90 || isNaN(alpha)) {
       data.elements['input2'].classList.add("error");
        isError = true;
    }
    
    if ( !(data.elements['task1'].checked || data.elements['task2'].checked || data.elements['task3'].checked) ) {
        document.getElementById('search').classList.add("error-text");
        isError = true;
    }
    if (isError == false) {
        let radius = a / (2 * Math.sin(alpha));
        let S = 0.5 * (a ** 2) * Math.tan(90 - alpha);
        let beta = 90 - alpha;
        output.innerHTML = "<p>Результат:</p>";
        if (data.elements['task1'].checked) {
            newElement1.innerHTML = "beta = " + beta;
            output.appendChild(newElement1);
        }
        if (data.elements['task2'].checked) {
            newElement2.innerHTML = "radius = " + radius;
            output.appendChild(newElement2);
        }
        if (data.elements['task3'].checked) {
            newElement3.innerHTML = "S = " + S;
            output.appendChild(newElement3);
        }
        
    }
    return true;
}

/* получаем элемент для ввода высоты */
let input1 = data.elements['input1'];
let input2 = data.elements['input2'];
let check = document.getElementById('search');

input1.onfocus = function() {
 this.classList.remove('error');
};
input2.onfocus = function() {
 this.classList.remove('error');
};
data.task1.onfocus = function() {
    check.classList.remove('error-text');
}

data.elements['task2'].onfocus = function() {
    check.classList.remove('error-text');
}

data.elements['task3'].onfocus = function() {
    check.classList.remove('error-text');
}
