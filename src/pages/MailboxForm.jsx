import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { addMailbox } from "../service/mailboxService";

export const MailboxForm = ({ fetchMailboxes }) => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (value) => {
    const mailbox = await addMailbox(value);
    const mailboxId = mailbox.data._id;
    await fetchMailboxes();
    navigate(`/mailboxes/${mailboxId}`);
  };
  return (
    <>
      <h1>New Mailbox</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="owner">Owner</label>
        <input
          id="owner"
          type="text"
          {...register("owner", { required: true })}
        />

        <label htmlFor="size">Size</label>
        <select
          id="size"
          {...register("size", { required: true })}
          defaultValue=""
        >
          <option value="" disabled>
            Select a Size
          </option>
          <option value="Small">Small</option>
          <option value="Medium">Medium</option>
          <option value="Large">Large</option>
        </select>

        <button>Submit</button>
      </form>
    </>
  );
};
