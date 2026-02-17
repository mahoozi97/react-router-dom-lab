const baseUrl = import.meta.env.VITE_BASE_URL;
import axios from "axios";

const getMailboxes = async () => {
  try {
    const mailboxes = await axios.get(`${baseUrl}/mailboxes`);
    return mailboxes;
  } catch (error) {
    console.log("Error fetching mailboxes", error);
  }
};

const addMailbox = async (data) => {
  try {
    const newMailbox = await axios.post(`${baseUrl}/mailboxes`, data);
    return newMailbox;
  } catch (error) {
    console.log("Error posting mailboxes", error);
  }
};

export { getMailboxes, addMailbox };
