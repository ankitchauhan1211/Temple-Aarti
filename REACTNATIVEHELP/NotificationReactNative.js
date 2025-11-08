// NotificationService.js
import { Platform, PermissionsAndroid } from 'react-native';
import PushNotification from 'react-native-push-notification';
import messaging from '@react-native-firebase/messaging';

const NotificationService = {
  // ✅ Initialize service
  async init() {
    this.createChannel();
    await this.requestPermission();
    this.listenForegroundMessages();
    this.listenNotificationOpened();
    this.handleBackgroundMessages();
  },

  // ✅ Create channel for Android
  createChannel() {
    if (Platform.OS === 'android') {
      PushNotification.createChannel(
        {
          channelId: 'default-channel-id',
          channelName: 'Default Channel',
          importance: 4,
          vibrate: true,
        },
        (created) => console.log('CreateChannel:', created)
      );
    }
  },

  // ✅ Request permission (iOS + Android 13+)
  async requestPermission() {
    try {
      if (Platform.OS === 'android' && Platform.Version >= 33) {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
        );
        console.log('Android notification permission:', granted === PermissionsAndroid.RESULTS.GRANTED);
      }

      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      console.log('iOS permission enabled:', enabled);
    } catch (error) {
      console.log('Permission error:', error);
    }
  },

  // ✅ Show local notification
  showLocalNotification(title, message) {
    PushNotification.localNotification({
      channelId: 'default-channel-id',
      title,
      message,
      playSound: true,
      soundName: 'default',
      importance: 'high',
      vibrate: true,
    });
  },

  // ✅ Schedule notification
  scheduleNotification(title, message, date) {
    PushNotification.localNotificationSchedule({
      channelId: 'default-channel-id',
      title,
      message,
      date,
      allowWhileIdle: true,
    });
  },

  // ✅ Listen foreground messages
  listenForegroundMessages() {
    messaging().onMessage(async (remoteMessage) => {
      console.log('Foreground message:', remoteMessage);
      this.showLocalNotification(
        remoteMessage.notification?.title || 'Notification',
        remoteMessage.notification?.body || ''
      );
    });
  },

  // ✅ Listen when app is opened by notification
  listenNotificationOpened() {
    // Background state
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log('Notification opened (background):', remoteMessage);
      // Navigate or handle your logic here
    });

    // Quit state
    messaging().getInitialNotification().then(remoteMessage => {
      if (remoteMessage) {
        console.log('Notification opened (quit):', remoteMessage);
        // Navigate or handle your logic here
      }
    });
  },

  // ✅ Background messages
  handleBackgroundMessages() {
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('Background message received:', remoteMessage);
      // Optionally show local notification for background messages
      this.showLocalNotification(
        remoteMessage.notification?.title || 'Notification',
        remoteMessage.notification?.body || ''
      );
    });
  },

  // ✅ Get FCM Token
  async getFcmToken() {
    try {
      const token = await messaging().getToken();
      console.log('FCM Token:', token);
      return token;
    } catch (error) {
      console.log('FCM Token error:', error);
    }
  },
};

export default NotificationService;
