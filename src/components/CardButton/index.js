import { Card } from 'antd';
import {
  EditOutlined,
  DeleteTwoTone,
  HeartOutlined,
  HeartFilled,
  PhoneOutlined,
  GlobalOutlined,
  MailOutlined,
} from "@ant-design/icons";
const { Meta } = Card;

const CardButton = (props) => {
  //Destructuring the props
  const { user, onEdit, onDelete, onToggleFavorite } =props 
  //Destructuring the user
  const { name, email, website, phone, favorite } = user;

  return (
    <Card 
      style={{ width: 300 }}
      cover={
        <img
          draggable={false}
          alt={name}
          src={`https://api.dicebear.com/6.x/avataaars/svg?seed=${user.username}`}
        />
      }
      actions={[
        favorite ? (
          <HeartFilled
            key="favorite"
            style={{ color: "red" }}
            onClick={() => onToggleFavorite(user.id)}
          />
        ) : (
          <HeartOutlined
            key="favorite"
            style={{ color: "red" }}
            onClick={() => onToggleFavorite(user.id)}
          />
        ),
        <EditOutlined key="edit" onClick={()=> onEdit(user)} /> ,
        <DeleteTwoTone key="delete" onClick={() => onDelete(user.id)} />,
      ]}
    >
      <Meta title={name} />
      <p className="mt-2 mb-1">
        <MailOutlined /> {email}
      </p>
      <p className="mt-2 mb-1">
        <PhoneOutlined /> {phone}
      </p>
      <p className="mt-2 mb-1">
        <GlobalOutlined /> https://{website}
      </p>
    </Card>
  );
};

export default CardButton;
