import NotificationDetail from "@/views/Notification/components/NotificationDetail";
import React from "react";

type Props = {
  id: string;
};

const NotificationDetailPage = ({ params }: { params: Props }) => {
  const id = params.id;
  return <NotificationDetail id={Number(id)} />;
};

export default NotificationDetailPage;