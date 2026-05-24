interface AlertMessageProps {
  message: string;
  tone?: "success" | "error";
}

function AlertMessage({ message, tone = "error" }: AlertMessageProps) {
  if (!message) {
    return null;
  }

  return <div className={`alert alert-${tone}`}>{message}</div>;
}

export default AlertMessage;
