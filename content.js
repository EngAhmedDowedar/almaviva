let sniperInterval = null;

// دالة مساعدة للبحث عن زر بنصه
function findButtonByText(text) {
    const buttons = Array.from(document.querySelectorAll('button'));
    return buttons.find(b => b.textContent.includes(text));
}

// دالة لإجبار المواقع الحديثة (زي Angular/React) على قراءة النصوص المدخلة
function triggerInput(element, value) {
    element.value = value;
    element.dispatchEvent(new Event('input', { bubbles: true }));
    element.dispatchEvent(new Event('change', { bubbles: true }));
}

// استقبال الأوامر من الإضافة
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    
    if (request.action === "login") {
        const userField = document.querySelector("input#username");
        const passField = document.querySelector("input#password");
        const loginBtn = document.querySelector("input#kc-login, button#kc-login");
        
        if(userField && passField && loginBtn) {
            triggerInput(userField, request.email);
            triggerInput(passField, request.password);
            loginBtn.click();
        } else {
            alert("يرجى فتح صفحة تسجيل الدخول أولاً!");
        }
    }
    
    if (request.action === "verifyOtp") {
        const inputs = document.querySelectorAll("input[type='text']");
        if(inputs.length >= 2) {
            const part1 = request.otp.substring(0, 3);
            const part2 = request.otp.substring(3, 6);
            
            triggerInput(inputs[0], part1);
            triggerInput(inputs[1], part2);
            
            setTimeout(() => {
                const verifyBtn = findButtonByText('Verify');
                if(verifyBtn) verifyBtn.click();
            }, 500);
        }
    }

    if (request.action === "startSniper") {
        if(sniperInterval) {
            alert("القناص يعمل بالفعل!");
            return;
        }
        alert("🎯 بدأ القنص! سيتم تحديث الفحص كل 25 ثانية.");
        
        sniperInterval = setInterval(() => {
            const checkBtn = findButtonByText('افحص الاماكن المتاحة');
            if (checkBtn) {
                checkBtn.click();
                console.log("تم النقر على الفحص...");
                
                // انتظار 3 ثواني لظهور زر الحجز
                setTimeout(() => {
                    const bookBtn = findButtonByText('الحجز');
                    if (bookBtn) {
                        bookBtn.click();
                        clearInterval(sniperInterval); // إيقاف القنص
                        
                        // إنذار صوتي وتنبيه
                        let audio = new Audio('https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg');
                        audio.play();
                        alert("🚨🚨 تم العثور على موعد! ادخل البيانات فوراً! 🚨🚨");
                    }
                }, 3000);
            }
        }, 25000);
    }
});