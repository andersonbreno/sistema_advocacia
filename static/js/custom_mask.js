function applyMask(value, pattern) {
    const digits = value.replace(/\D/g, '');
    let result = '';
    let digitIndex = 0;

    for (const character of pattern) {
        if (character === '0') {
            if (digitIndex >= digits.length) break;
            result += digits[digitIndex++];
        } else if (digitIndex < digits.length) {
            result += character;
        }
    }

    return result;
}

document.addEventListener('input', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;

    let pattern;
    if (input.classList.contains('cpf-mask')) pattern = '000.000.000-00';
    else if (input.classList.contains('mask-cnpj')) pattern = '00.000.000/0000-00';
    else if (input.classList.contains('mask-cep')) pattern = '00.000-000';
    else if (input.classList.contains('mask-telefone')) {
        const digitCount = input.value.replace(/\D/g, '').length;
        pattern = digitCount > 10 ? '(00) 00000-0000' : '(00) 0000-0000';
    } else if (input.classList.contains('process-mask')) {
        pattern = '0000000-00.0000.0.00.0000';
    }

    if (pattern) {
        const position = input.selectionStart;
        const previousLength = input.value.length;
        input.value = applyMask(input.value, pattern);
        if (position !== null) {
            const difference = input.value.length - previousLength;
            input.setSelectionRange(Math.max(0, position + difference), Math.max(0, position + difference));
        }
    }
});
