// permissions.js
import { Platform } from "react-native";
import {
  PERMISSIONS,
  request,
  check,
  RESULTS,
} from "react-native-permissions";

const requestPermission = async (type) => {
  try {
    let permission;

    switch (type) {
      case "camera":
        permission =
          Platform.OS === "ios"
            ? PERMISSIONS.IOS.CAMERA
            : PERMISSIONS.ANDROID.CAMERA;
        break;

      case "location":
        permission =
          Platform.OS === "ios"
            ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
            : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
        break;

      case "microphone":
        permission =
          Platform.OS === "ios"
            ? PERMISSIONS.IOS.MICROPHONE
            : PERMISSIONS.ANDROID.RECORD_AUDIO;
        break;

      case "storage":
        permission =
          Platform.OS === "ios"
            ? PERMISSIONS.IOS.PHOTO_LIBRARY
            : /* Android 13+ has new media permissions, use READ_MEDIA_IMAGES instead of READ_EXTERNAL_STORAGE */
            Platform.Version >= 33
            ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
            : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
        break;

      case "contacts":
        permission =
          Platform.OS === "ios"
            ? PERMISSIONS.IOS.CONTACTS
            : PERMISSIONS.ANDROID.READ_CONTACTS;
        break;

      case "calendar":
        permission =
          Platform.OS === "ios"
            ? PERMISSIONS.IOS.CALENDARS
            : PERMISSIONS.ANDROID.READ_CALENDAR;
        break;

      case "notifications":
        permission =
          Platform.OS === "ios"
            ? PERMISSIONS.IOS.NOTIFICATIONS
            : null; // Android notifications are granted at install
        break;

      case "bluetooth":
        permission =
          Platform.OS === "ios"
            ? PERMISSIONS.IOS.BLUETOOTH_PERIPHERAL
            : PERMISSIONS.ANDROID.BLUETOOTH;
        break;

      default:
        return { status: "unavailable", message: "Invalid permission type" };
    }

    if (!permission) return { status: "unavailable", message: "Not required on this platform" };

    // 🔹 Permission check
    const result = await check(permission);
    if (result === RESULTS.GRANTED) {
      return { status: "granted" };
    }

    // 🔹 Permission request
    const reqResult = await request(permission);
    return { status: reqResult };
  } catch (err) {
    return { status: "error", error: err };
  }
};

export default requestPermission;

