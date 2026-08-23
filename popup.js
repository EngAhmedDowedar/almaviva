// إرسال البيانات لسكربت المحتوى
function sendAction(action, data = {}) {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        chrome.tabs.sendMessage(tabs[0].id, {action: action, ...data});
    });
}

document.getElementById('loginBtn').addEventListener('click', () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    sendAction('login', {email: email, password: password});
});

document.getElementById('verifyBtn').addEventListener('click', () => {
    const otp = document.getElementById('otp').value.replace(/\s|-/g, '');
    if (otp.length === 6) {
        sendAction('verifyOtp', {otp: otp});
    } else {
        alert("الكود غير صحيح، يجب أن يكون 6 أرقام.");
    }
});

document.getElementById('snipeBtn').addEventListener('click', () => {
    sendAction('startSniper');
});