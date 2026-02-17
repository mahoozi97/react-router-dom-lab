import { Spin } from "antd";
import { useParams } from "react-router";

export const MailboxDetails = ({ mailboxes }) => {
  const { mailboxId } = useParams();

  const singleMailbox = mailboxes.find((mail) => {
    return mail._id === mailboxId;
  });

  const index = mailboxes.indexOf(singleMailbox) + 1;

  if (!singleMailbox) {
    return (
      <Spin style={{ marginTop: "20px" }} description="Loading" size="large" />
    );
  }

  return (
    <>
      <div>
        <h1>Mailbox {index}</h1>
        <h2>Details</h2>
        <p>Boxholder: {singleMailbox.owner}</p>
        <p>Box Size: {singleMailbox.size}</p>
      </div>
    </>
  );
};
