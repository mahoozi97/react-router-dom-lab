import { Link } from "react-router";
import { Spin } from "antd";

export const MailboxList = ({ mailboxes }) => {
  return (
    <>
      {mailboxes.length > 0 ? (
        <ul>
          {mailboxes.map((mail, index) => (
            <li key={mail._id}>
              <Link to={`/mailboxes/${mail._id}`}>Mailbox {index + 1}</Link>
            </li>
          ))}
        </ul>
      ) : (
        <Spin
          style={{ marginTop: "20px" }}
          description="Loading"
          size="large"
        />
      )}
    </>
  );
};
