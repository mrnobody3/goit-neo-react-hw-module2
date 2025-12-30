import css from "./Notification.module.css";
import clsx from "clsx";

const Notification = () => {
  return (
    <>
      <p className={clsx(css.mussingFeedback)}>Not feedback yet</p>
    </>
  );
};
export default Notification;
