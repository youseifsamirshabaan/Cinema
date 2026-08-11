export function formatCurrency(value) {
    return `$${value.toFixed(2)}`;
}

export function generateBookingId() {
    return `CB-${Math.floor(100000 + Math.random() * 900000)}`;
}

export function createQRCodeText(text) {
    return text.split('').map((char, index) => {
        if (index % 2 === 0) return char.toUpperCase();
        return char;
    }).join('');
}
