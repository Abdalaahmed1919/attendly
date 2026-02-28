import { db } from './firebase-config.js';
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";
import { getStudentPassword } from './getStudentPassword.js';

const groupSelect = document.getElementById('centerName');
const form = document.getElementById('attendlyForm');
const examInput = document.getElementById('examNumber');
const phoneInput = document.getElementById('phoneNumber');
const resultBox = document.getElementById('resultBox');
const accessCode = document.getElementById('accessCode');

// الجروبات المسموح بها فقط
const allowedGroups = ["01", "02", "03", "04", "05", "06"];

// دالة لتحميل الجروبات من Firestore
async function loadGroups() {
    groupSelect.innerHTML = '<option value="" disabled selected>اختر السنتر</option>';

    try {
        const groupsRef = collection(db, "teachers", "1", "groups");
        const snapshot = await getDocs(groupsRef);

        snapshot.forEach(doc => {
            const data = doc.data();
            const groupId = doc.id;

            if (!allowedGroups.includes(groupId)) return;

            const option = document.createElement("option");
            option.value = groupId;
            option.textContent = data.name; // هنا الاسم اللي هيظهر
            groupSelect.appendChild(option);
        });
    } catch (err) {
        console.error("حدث خطأ أثناء جلب الجروبات:", err);
    }
}

// استدعاء الدالة عند تحميل الصفحة
loadGroups();

// التعامل مع الفورم
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const groupId = groupSelect.value;
    const kashfNumber = examInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!groupId || !kashfNumber || !phone) {
        accessCode.textContent = "من فضلك اكمل كل الحقول";
        resultBox.style.display = 'block';
        return;
    }

    accessCode.textContent = "جاري البحث...";
    resultBox.style.display = 'block';

    const result = await getStudentPassword(groupId, kashfNumber, phone);

    if (result) {
        document.getElementById("studentName").textContent = result.name;
        document.getElementById("studentCode").textContent = result.studentCode;
        document.getElementById("accessCode").textContent = result.password;
    } else {
        document.getElementById("studentName").textContent = "";
        document.getElementById("studentCode").textContent = "";
        document.getElementById("accessCode").textContent = "الكود أو رقم الموبايل غير صحيح";
    }
});