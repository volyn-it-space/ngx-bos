export const environment = {
	roles: [],
	production: true,
	appId: 'appId',
	url: 'https://it.webart.work',
	sign: {
		logo: '',
	},
	// Who can open the admin pages: the Firebase uid (exact, valid in this Firebase project only) or the
	// verified Google email (keeps working if the app moves to another project). This only decides what
	// the app shows; the admin lists in `firestore.rules` do the protecting. Keep them the same.
	admins: [
		{
			email: 'ceo@webart.work',
			uid: 'F3elGD7429UUbXVW1wqkUlBP7Gz2',
		},
	],
	// Public web app configuration: it identifies the Firebase project and is not a secret. Access is
	// controlled by the authorized domains and the sign-in providers in the Firebase console.
	firebase: {
		apiKey: 'AIzaSyCwzu5KV7hNIIcf9MW9ExbyibgcaoFBxms',
		authDomain: 'ngx-bos.firebaseapp.com',
		projectId: 'ngx-bos',
		storageBucket: 'ngx-bos.firebasestorage.app',
		messagingSenderId: '268554218095',
		appId: '1:268554218095:web:50ee5f009ba23c44563b9a',
		measurementId: 'G-F78RC4K0JM',
	},
	// The Firestore database of this app inside the Firebase project above (the project belongs to this
	// app only). Its rules and indexes are `firestore.rules` and `firestore.indexes.json` (see `firebase.json`).
	firestoreDatabase: '(default)',
	image: {
		default: 'https://bos.volynit.space/logo.png',
		logo: 'https://bos.volynit.space/logo.png',
	},
	meta: {
		title: 'Volyn IT Space',
		description:
			'Розробка веб і мобільних застосунків для вашого бізнесу',
		favicon: 'https://bos.volynit.space/favicon.png',
		image: 'https://bos.volynit.space/images/workspace.webp',
	},
	defaultLanguageCode: 'ua',
	languages: [
		{
			code: 'ua',
			name: 'Ukrainian',
			nativeName: '\u0423\u043a\u0440\u0430\u0457\u043d\u0441\u044c\u043a\u0430',
		},
		{
			code: 'en',
			name: 'English',
			nativeName: 'English',
		},
	],
};
