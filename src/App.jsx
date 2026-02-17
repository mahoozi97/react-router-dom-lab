import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";
import { MailboxList } from "./pages/MailboxList";
import { MailboxForm } from "./pages/MailboxForm";
import { MailboxDetails } from "./pages/MailboxDetails";
import { Navbar } from "./components/Navbar";
import { getMailboxes } from "./service/mailboxService";

export const App = () => {
  const [mailboxes, setMailboxes] = useState([]);

  const fetchMailboxes = async () => {
    const allMailboxes = await getMailboxes();
    setMailboxes(allMailboxes.data);
  };

  useEffect(() => {
    fetchMailboxes();
  }, []);
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <main>
              <h1>Post Office</h1>
            </main>
          }
        />
        <Route
          path="/mailboxes"
          element={<MailboxList mailboxes={mailboxes} />}
        />
        <Route
          path="/new-mailbox"
          element={<MailboxForm fetchMailboxes={fetchMailboxes} />}
        />
        <Route
          path="/mailboxes/:mailboxId"
          element={<MailboxDetails mailboxes={mailboxes} />}
        />
      </Routes>
    </>
  );
};
