// NotificationService.js
import { Platform } from 'react-native';
import PushNotification from 'react-native-push-notification';
import messaging from '@react-native-firebase/messaging';
import SystemSetting from 'react-native-system-setting';

const NotificationService = {
  // ✅ Initialize service
  init() {
    this.createChannel();
    this.requestPermission();
    this.listenForegroundMessages();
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

  // ✅ Request permission for iOS
  async requestPermission() {
    try {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;
      console.log('Permission enabled:', enabled);
    } catch (error) {
      console.log('Permission error:', error);
    }
  },

  // ✅ Show local notification
  showLocalNotification(title, message) {
    PushNotification.localNotification({
      channelId: 'default-channel-id',
      title: title,
      message: message,
      playSound: true,
      soundName: 'default',
      importance: 'high',
    });
  },

  // ✅ Schedule notification
  scheduleNotification(title, message, date) {
    PushNotification.localNotificationSchedule({
      channelId: 'default-channel-id',
      title: title,
      message: message,
      date: date,
      allowWhileIdle: true,
    });
  },

  // ✅ Listen for foreground Firebase messages
  listenForegroundMessages() {
    messaging().onMessage(async (remoteMessage) => {
      console.log('Foreground message:', remoteMessage);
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

  // 🔊 Volume Functions
  async getVolume() {
    try {
      const volume = await SystemSetting.getVolume('music');
      console.log('Current Volume:', volume);
      return volume;
    } catch (error) {
      console.log('Get Volume error:', error);
    }
  },

  async setVolume(value) {
    try {
      await SystemSetting.setVolume(value, {
        type: 'music',
        playSound: true,
        showUI: true,
      });
      console.log('Volume Set to:', value);
    } catch (error) {
      console.log('Set Volume error:', error);
    }
  },

  async volumeUp() {
    try {
      let current = await this.getVolume();
      let newVolume = Math.min(current + 0.1, 1); // Max volume = 1
      await this.setVolume(newVolume);
    } catch (error) {
      console.log('Volume Up error:', error);
    }
  },

  async volumeDown() {
    try {
      let current = await this.getVolume();
      let newVolume = Math.max(current - 0.1, 0); // Min volume = 0
      await this.setVolume(newVolume);
    } catch (error) {
      console.log('Volume Down error:', error);
    }
  },
};

export default NotificationService;

