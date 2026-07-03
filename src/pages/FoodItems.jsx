import axios from 'axios';

// The exact port your Java Item-Service is listening on
const ITEM_SERVICE_URL = 'http://localhost:8084'; 

export const fetchLiveItems = async () => {
  try {
    // Frontend knocks on the Backend's door:
    const response = await axios.get(`${ITEM_SERVICE_URL}/items`);
    return response.data; // This is the JSON data sent back from your database!
  } catch (error) {
    console.error("Could not fetch data from Spring Boot:", error);
    throw error;
  }
};
