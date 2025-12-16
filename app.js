/* BZM FULL PROJECT + LANG */
const ADMIN_PASSWORD="zino#mouloud#sofyan#";
const firebaseConfig={apiKey:"AIzaSyDs7ChIRz7EqsDUznktbK8UktvesExo",authDomain:"bzm-app-4bac2.firebaseapp.com",databaseURL:"https://bzm-ts-default-rtdb.firebaseio.com/",projectId:"bzm-app-4bac2"};
firebase.initializeApp(firebaseConfig);
const db=firebase.database();
const TRANSLATIONS={en:{login:"Login",create:"Create account",choose:"Choose card",pay:"Proceed to PayPal",dash:"User Dashboard",cards:"Your Cards",bonus:"Request Bonus",logout:"Logout",admin:"Admin Panel",prices:"Prices",bonuses:"Bonuses",paypal:"PayPal",save:"Save",footer:"© BZM"},ar:{login:"تسجيل الدخول",create:"إنشاء حساب",choose:"اختر البطاقة",pay:"الدفع عبر بايبال",dash:"لوحة المستخدم",cards:"بطاقاتك",bonus:"طلب مكافأة",logout:"تسجيل الخروج",admin:"لوحة الأدمن",prices:"الأسعار",bonuses:"المكافآت",paypal:"بايبال",save:"حفظ",footer:"© BZM"},"pt-BR":{login:"Entrar",create:"Criar conta",choose:"Escolher cartão",pay:"Pagar PayPal",dash:"Painel",cards:"Seus cartões",bonus:"Solicitar bônus",logout:"Sair",admin:"Admin",prices:"Preços",bonuses:"Bônus",paypal:"PayPal",save:"Salvar",footer:"© BZM"}};
let CURRENT_LANG=localStorage.getItem("lang")||navigator.language||"en";
function T(){return TRANSLATIONS[CURRENT_LANG]||TRANSLATIONS[CURRENT_LANG.split("-")[0]]||TRANSLATIONS.en}
function applyLang(){const t=T();const map={"txt-login":t.login,"txt-create":t.create,"txt-choose":t.choose,"pay-btn":t.pay,"txt-user-dashboard":t.dash,"txt-your-cards":t.cards,"request-bonus-btn":t.bonus,"logout-btn":t.logout,"txt-admin-panel":t.admin,"txt-prices":t.prices,"txt-bonuses":t.bonuses,"txt-paypal":t.paypal,"save-admin":t.save,"txt-footer":t.footer};Object.keys(map).forEach(id=>{const el=document.getElementById(id);if(el)el.innerText=map[id]});document.documentElement.dir=CURRENT_LANG.startsWith("ar")?"rtl":"ltr"}
document.getElementById("lang-select").onchange=e=>{CURRENT_LANG=e.target.value;localStorage.setItem("lang",CURRENT_LANG);applyLang()}
document.getElementById("admin-logout").onclick=()=>{document.getElementById("admin-screen").classList.add("hidden");document.getElementById("auth-screen").classList.remove("hidden")}
applyLang();
