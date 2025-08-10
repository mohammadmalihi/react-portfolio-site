import { fetchGeneralInfo } from "../../API/apiServices";
import axios from "axios";

const BASE_URL = "https://samizco.ir/api";

export const fetchInactivitySettings = async () => {
  try {
    const response = await axios.post(`${BASE_URL}/simple_configs`, {
      headers: {
        accept: "*/*",
      },
    });

    if (response.data.status) {
      const inactivityLimit = parseInt(
        response.data.data.table_page_rows_number
      );
      const checkInterval = inactivityLimit;
      return { inactivityLimit, checkInterval };
    } else {
      throw new Error("Unable to fetch inactivity settings");
    }
  } catch (error) {
    console.error("Error fetching inactivity settings:", error);
    throw error;
  }
};

export async function setInactivityInterval() {
  try {
    const { inactivityLimit, checkInterval } = await fetchInactivitySettings();

    let lastActivityTime = new Date().getTime();

    const resetTimer = () => {
      lastActivityTime = new Date().getTime();
    };

    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("mousedown", resetTimer);
    window.addEventListener("keydown", resetTimer);
    window.addEventListener("touchstart", resetTimer);
    window.addEventListener("click", resetTimer);

    const checkInactivity = () => {
      const currentTime = new Date().getTime();

      if (currentTime - lastActivityTime > inactivityLimit) {
        console.log("کاربر غیرفعال بوده است. در حال لاگ‌اوت...");

        localStorage.removeItem("token");
        sessionStorage.clear();

        window.location.href = "/login";
      }
    };

    setInterval(checkInactivity, checkInterval);
  } catch (error) {
    console.error("Error setting inactivity interval:", error);
  }
}

setInactivityInterval();
