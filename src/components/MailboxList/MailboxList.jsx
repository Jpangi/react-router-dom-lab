import { Link } from "react-router"

const MailboxList = (props) =>{

    return (
    <>
      <h1>Mailbox List</h1>
      {props.mailboxes.map((currentMailbox) => {
        return (
          <li key={currentMailbox._id}>
            <Link to={`/mailboxes/${currentMailbox._id}`}>
              Mailbox {currentMailbox._id}
            </Link>
          </li>
        );
      })}
    </>
    )
}

export default MailboxList