  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import {
    getDatabase,
    ref,
    child,
    get,
    push,
    set,
    onValue,
    serverTimestamp,
  } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";
  
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyBwCWCDzXN0t4YjkkTAw9qPRN_p3LXQFEI",
    authDomain: "humberdemo-fb9d9.firebaseapp.com",
    projectId: "humberdemo-fb9d9",
    storageBucket: "humberdemo-fb9d9.firebasestorage.app",
    messagingSenderId: "783653387329",
    appId: "1:783653387329:web:f0dc6c538184d8dc1c9ac0"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  const database = getDatabase(app);

  const comments = ref(database, "comments");

  console.log(comments);

  onValue(
    comments,
    (snapshot) => {
      
        let chat=document.getElementById("chat");

        chat.replaceChildren();

        snapshot.forEach((childSnapshot) => {
            const childKey = childSnapshot.key;
            const childData = childSnapshot.val();

            console.log(childData.name)


            chat.innerHTML += `<li>
                ${childData.name} - ${childData.comment}
                </li>`;

    });

}
);

const add = document.getElementById("add");

add.addEventListener("click", function(){
    
    const name=document.getElementById("name");
    const comment=document.getElementById("comment");

    console.log(name.value);

    const newComment = push(comments);

    set(newComment, {
        name: name.value,
        comment: comment.value,
        date: serverTimestamp()

    })

});