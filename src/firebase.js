import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// بيانات مشروعك الصح من الصورة اللي بعتها
const firebaseConfig = {
  apiKey: "AIzaSyCzLDoAou9pesCs186TGFQLVu1DxUmAl1E",
  authDomain: "news-portal-3b702.firebaseapp.com",
  projectId: "news-portal-3b702",
  storageBucket: "news-portal-3b702.firebasestorage.app",
  messagingSenderId: "303951853745",
  appId: "1:303951853745:web:703f6ce949061d7f2bca90",
  measurementId: "G-T21K40B636"
};

// تشغيل الفايربيز
const app = initializeApp(firebaseConfig);

// تصدير قاعدة البيانات (الـ Firestore) عشان تستخدمها في الأخبار
export const db = getFirestore(app);

export default app;