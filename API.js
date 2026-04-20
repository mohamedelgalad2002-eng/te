// --- 1. التعامل مع تسجيل الأجهزة (Add Device) ---
const deviceForm = document.getElementById("deviceForm");

if (deviceForm) {
    deviceForm.onsubmit = async (e) => {
        e.preventDefault();

        const newDevice = {
            user: document.getElementById("userName").value,
            device: document.getElementById("deviceName").value,
            processor: document.getElementById("procName").value,
            extra: document.getElementById("extraSpecs").value
        };

        try {
            const response = await fetch("http://localhost:3000/user_reviews", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newDevice)
            });

            if (response.ok) {
                alert("✅ تم تسجيل الجهاز بنجاح!");
                deviceForm.reset();
            } else {
                alert("❌ فشل التسجيل، تأكد من السيرفر.");
            }
        } catch (error) {
            console.error("خطأ:", error);
            alert("❌ تأكد أن الـ json-server يعمل.");
        }
    };
}

// --- 2. التعامل مع الشكاوي (Expert Support) ---
const supportForm = document.querySelector('form');

// بنتاكد إننا في صفحة الشكاوي وما بنلخبطش مع صفحة الأجهزة
if (supportForm && !document.getElementById("deviceForm")) {
    supportForm.onsubmit = async (e) => {
        e.preventDefault();

        const newMessage = {
            name: document.querySelector('input[placeholder="Your Name"]').value,
            email: document.querySelector('input[placeholder="Your Email"]').value,
            message: document.querySelector('textarea').value
        };

        try {
            const response = await fetch("http://localhost:3000/support_messages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newMessage)
            });

            if (response.ok) {
                alert("✅ تم إرسال رسالتك بنجاح!");
                supportForm.reset();
            } else {
                alert("❌ فشل إرسال الرسالة.");
            }
        } catch (error) {
            console.error("خطأ:", error);
            alert("❌ السيرفر غير متصل.");
        }
    };
}

// --- 3. عرض البيانات في صفحة الـ Specs ---
async function loadComparison() {
    const container = document.getElementById("comparison-results");
    if (!container) return;

    try {
        const res = await fetch("http://localhost:3000/user_reviews");
        const data = await res.json();

        container.innerHTML = data.map(item => `
            <div class="tech-card">
                <h3>${item.device}</h3>
                <p>👤 <strong>Added by:</strong> ${item.user}</p>
                <p>⚙️ <strong>CPU:</strong> ${item.processor}</p>
                <p>🔋 <strong>Battery/RAM:</strong> ${item.extra}</p>
            </div>
        `).join('');
    } catch (error) {
        console.error("خطأ في جلب البيانات:", error);
    }
}

// تشغيل جلب البيانات عند تحميل الصفحة
loadComparison();