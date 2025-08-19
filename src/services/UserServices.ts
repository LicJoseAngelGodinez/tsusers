import { API_URL } from "@/constants/constants";
import { type UsersResults, type User } from "@/types/types";

export const getUsers = async ():Promise<User[]> => {
  try {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
    }

    const result: UsersResults = await response.json();
    
    if (!result || !Array.isArray(result.results)) {
      throw new Error('Invalid response format: expected results array');
    }

    return [...result.results];
    
  } catch (error) {

    if (error instanceof TypeError) {
        console.error('Network error:', error.message);
        throw new Error('Failed to connect to the server. Please check your internet connection.');
    } else if (error instanceof SyntaxError) {
        console.error('JSON parsing error:', error.message);
        throw new Error('Invalid response format from server.');
    } else {
        console.error('API error:', error);
        throw error; // Re-throw to let the caller handle it
    }
  }
}