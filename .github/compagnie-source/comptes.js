// Comptes des joueurs (Firebase). Cette configuration est publique par nature :
// ce sont les règles Firestore qui réservent à chacun ses propres compagnies.
const Comptes=(()=>{
  const app=FB.initializeApp({apiKey:"AIzaSyCwEecwuOr9oJekC7_65Ruklxi9hvQBGK4",authDomain:"compagnie-aerienne-bf908.firebaseapp.com",projectId:"compagnie-aerienne-bf908",storageBucket:"compagnie-aerienne-bf908.firebasestorage.app",messagingSenderId:"780917909606",appId:"1:780917909606:web:a1520ab9be4467792ea5a7"});
  const auth=FB.initializeAuth(app,{persistence:[FB.indexedDBLocalPersistence,FB.browserLocalPersistence]});auth.languageCode=typeof LANGUE==='string'?LANGUE:'fr';
  if(location.hostname==='localhost')FB.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});   // essais en local seulement
  const db=FB.getFirestore(app),col=u=>FB.collection(db,'joueurs',u.uid,'compagnies');
  const MOTS={'auth/invalid-credential':'E-mail ou mot de passe incorrect.','auth/wrong-password':'E-mail ou mot de passe incorrect.','auth/user-not-found':'E-mail ou mot de passe incorrect.','auth/invalid-email':'Cette adresse e-mail n’est pas valide.',
    'auth/email-already-in-use':'Un compte existe déjà avec cet e-mail. Connecte-toi, ou demande un nouveau mot de passe.','auth/weak-password':'Mot de passe trop simple : mets au moins 8 caractères.','auth/password-does-not-meet-requirements':'Mot de passe trop simple : allonge-le un peu.',
    'auth/too-many-requests':'Trop d’essais. Attends quelques minutes, puis recommence.','auth/network-request-failed':'Pas de connexion internet. Réessaie dans un moment.','auth/user-disabled':'Ce compte a été désactivé.','auth/operation-not-allowed':'La connexion par e-mail n’est pas activée sur le serveur.'};
  // Classements : jamais de texte libre, seulement un pseudo choisi dans une liste (trois nombres), une ville et un score
  const scores=t=>FB.collection(db,'classements',t,'scores'),TABS='_classements';
  const mesTab=async u=>{try{const d=await FB.getDoc(FB.doc(col(u),TABS));return JSON.parse(d.data().partie).tabs||[]}catch{return[]}};
  return {
    async publier(u,t,p,s,h){const L=await mesTab(u);if(!L.includes(t))await FB.setDoc(FB.doc(col(u),TABS),{partie:JSON.stringify({tabs:[...L,t].slice(-400)})});await FB.setDoc(FB.doc(scores(t),u.uid),{p,s,h,t:FB.serverTimestamp()})},
    async meilleurs(t){const r=await FB.getDocs(FB.query(scores(t),FB.orderBy('s','desc'),FB.limit(50)));return r.docs.map(d=>({u:d.id,...d.data(),t:0}))},
    async retirer(u){for(const t of await mesTab(u))await FB.deleteDoc(FB.doc(scores(t),u.uid))},
    surChange:f=>FB.onAuthStateChanged(auth,f),
    entrer:(m,p)=>FB.signInWithEmailAndPassword(auth,m,p), creer:(m,p)=>FB.createUserWithEmailAndPassword(auth,m,p),
    oubli:m=>FB.sendPasswordResetEmail(auth,m), sortir:()=>FB.signOut(auth),
    mot:e=>MOTS[e?.code]||'Ça n’a pas marché. Réessaie dans un moment.'+(e?.code?' ('+e.code+')':''),
    base:u=>({get:()=>FB.getDocs(col(u)),doc:id=>({set:d=>FB.setDoc(FB.doc(col(u),id),d)})}),
    async supprimer(p){const u=auth.currentUser;await FB.reauthenticateWithCredential(u,FB.EmailAuthProvider.credential(u.email,p));
      for(const t of await mesTab(u))await FB.deleteDoc(FB.doc(scores(t),u.uid));
      const r=await FB.getDocs(col(u));for(const d of r.docs)await FB.deleteDoc(d.ref);await FB.deleteUser(u)}
  };
})();
