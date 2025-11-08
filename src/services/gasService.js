import { songsList } from './song.js';
const GAS_URL = "https://script.google.com/macros/s/AKfycbyYB77nHrLG3JW5ovz6r6tIDX6Fjz5xwX3L1Cx4eb3tyCvbJx8_GAQ0tgzRqqW8iJXG/exec";
export async function fetchAartis() {
  try {
    const res = await fetch(GAS_URL); // replace
    if (!res.ok) throw new Error('Network response not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.warn('fetchAartis error', err);
    return songsList   
  }
}
