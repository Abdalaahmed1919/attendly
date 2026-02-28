import { db } from './firebase-config.js';
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

export async function getStudentPassword(groupId, kashfNumber, phone) {

  let numberPart = kashfNumber.match(/\d+/)?.[0] || "";
  let letterPart = kashfNumber.match(/[A-Za-z]+/)?.[0] || "";

  numberPart = numberPart.padStart(4, '0');

  const studentCode = `1${groupId}${numberPart}${letterPart}`;

  try {
    const studentRef = doc(db, "teachers", "1", "groups", groupId, "students", studentCode);
    const studentSnap = await getDoc(studentRef);

    if (!studentSnap.exists()) {
      return null;
    }

    const studentData = studentSnap.data();

    if (studentData.student_phone === phone || studentData.parent_phone === phone) {
      return {
        password: studentData.password,
        studentCode: studentCode,
        name: studentData.name
      };
    } else {
      return null;
    }

  } catch (err) {
    console.error("خطأ:", err);
    return null;
  }
}