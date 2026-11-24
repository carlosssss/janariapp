// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAQwIbCxc61MF6plWB_Zqy8KMSHdlVAX1E",
  authDomain: "janariapp-5397f.firebaseapp.com",
  databaseURL: "https://janariapp-5397f-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "janariapp-5397f",
  storageBucket: "janariapp-5397f.firebasestorage.app",
  messagingSenderId: "303780107506",
  appId: "1:303780107506:web:26c43f0ed932f8a450ec6b",
  measurementId: "G-C7D6Z6FXS9"
};

firebase.initializeApp(firebaseConfig);

var auth = firebase.auth();
var firestore = firebase.firestore();
var database = firebase.database();
