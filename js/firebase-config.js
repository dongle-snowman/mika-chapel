/**
 * Firebase 웹 앱 설정 파일 (meekaa-chapel Realtime Database 연동)
 */
export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyD7QZV3yuY3D4IyQyUhLgjRC_Fn_mOmgL0',
  authDomain: 'meekaa-chapel.firebaseapp.com',
  databaseURL: 'https://meekaa-chapel-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'meekaa-chapel',
  storageBucket: 'meekaa-chapel.firebasestorage.app',
  messagingSenderId: '177064305448',
  appId: '1:177064305448:web:c049a72c3f18e731c8661d',
  measurementId: 'G-WVX07S7TFE',
};

export function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG &&
      typeof FIREBASE_CONFIG.databaseURL === 'string' &&
      FIREBASE_CONFIG.databaseURL.startsWith('https://') &&
      typeof FIREBASE_CONFIG.apiKey === 'string' &&
      FIREBASE_CONFIG.apiKey.trim().length > 0
  );
}
