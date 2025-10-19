var input = '';

function add(val) {
    if (input === '0') {
        input = val;
    } else {
        input += val;
    }
    document.getElementById('screen').innerText = input;
}

function clr() {
    input = '0';
    document.getElementById('screen').innerText = input;
}

function del() {
    input = input.slice(0, -1);
    if (input === '') {
        input = '0';
    }
    document.getElementById('screen').innerText = input;
}

function calc() {
    try {
        input = eval(input).toString();
        document.getElementById('screen').innerText = input;
    } catch (e) {
        document.getElementById('screen').innerText = 'Error';
        input = '0';
    }
}