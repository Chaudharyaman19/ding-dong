import axios from "axios";
// import { API_URL } from '@env';
const API_URL_CONFIG = "https://d4dramadresses.com:8000"

class IdeaApi {

    async getAllActiveIdeas() {
        try {
            const response = await axios.get(
                `${API_URL_CONFIG}/ideas/get-all-active-ideas`,
                {
                    headers: {
                        'accept': 'application/json',
                        'Content-Type': 'application/json',
                    }
                }
            );

            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error getting active ideas:", error);
            
            // Handle specific error codes from Swagger
            if (error.response) {
                switch (error.response.status) {
                    case 400:
                        //console.error("Bad request - Invalid parameters");
                        break;
                    case 404:
                        //console.error("Unable to delete cards!!");
                        break;
                    default:
                        //console.error(`HTTP Error: ${error.response.status}`);
                }
            }
            
            return false;
        }
    }

    async addIdea({ shopId, shopkeeprId, lat, long }) {
        try {
            const payload = {
                shopId,
                shopkeeprId,
                lat,
                long
            };

            const response = await axios.post(
                `${API_URL_CONFIG}/shop/get-shopdetails`,
                payload
            );

            if (response.status === 200) {
                return response.data;
            } else {
                return false;
            }
        } catch (error) {
            //console.error("Error fetching shop:", error);
            return false;
        }
    }

}

export const ideaApi = new IdeaApi();
