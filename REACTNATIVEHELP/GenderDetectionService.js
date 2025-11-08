import { useState, useEffect } from 'react';
import { Platform, Alert } from 'react-native';
import { Camera, useCameraDevices } from 'react-native-vision-camera';

const API_KEY = 'YOUR_FACEPP_API_KEY';
const API_SECRET = 'YOUR_FACEPP_API_SECRET';

const GenderDetectionService = () => {
  const devices = useCameraDevices();
  const device = devices.front || devices.back;

  const [cameraPermission, setCameraPermission] = useState(false);

  useEffect(() => {
    (async () => {
      const status = await Camera.requestCameraPermission();
      setCameraPermission(status === 'authorized');
    })();
  }, []);

  // Capture photo function
  const capturePhoto = async (cameraRef) => {
    if (!cameraRef) return;

    try {
      const photo = await cameraRef.takePhoto({
        qualityPrioritization: 'balanced',
        skipMetadata: true,
      });

      const base64 = await photoToBase64(photo.path);
      detectGender(base64);
    } catch (error) {
      console.log('Capture error:', error);
    }
  };

  // Convert photo to base64
  const photoToBase64 = async (uri) => {
    const response = await fetch(uri);
    const blob = await response.blob();
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
      reader.onerror = reject;
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.readAsDataURL(blob);
    });
  };

  // Call Face++ API to detect gender
  const detectGender = async (imageBase64) => {
    try {
      const formData = new FormData();
      formData.append('api_key', API_KEY);
      formData.append('api_secret', API_SECRET);
      formData.append('image_base64', imageBase64);
      formData.append('return_attributes', 'gender,age');

      const response = await fetch('https://api-us.faceplusplus.com/facepp/v3/detect', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (data.faces && data.faces.length > 0) {
        const gender = data.faces[0].attributes.gender.value;
        const age = data.faces[0].attributes.age.value;
        Alert.alert('Gender Detection', `Gender: ${gender}, Age: ${age}`);
      } else {
        Alert.alert('No Face Detected');
      }
    } catch (error) {
      console.log('Face++ error:', error);
      Alert.alert('Error detecting gender');
    }
  };

  return {
    device,
    cameraPermission,
    capturePhoto,
  };
};

export default GenderDetectionService;

