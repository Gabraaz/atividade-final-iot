import axios from "axios";



const sheets ={
    toggleLED: (stateLED) => api.post("botaoled/data", stateLED),

    getLED: () => api.get("botaoled/data/last"),
};

export default sheets
