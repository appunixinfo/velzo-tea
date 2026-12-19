import PremixOrderForm from "../components/PremixOrderForm";

export default function PremixOrder({ user, onAuthSuccess, onLogout }) {
  return (
    <PremixOrderForm
      user={user}
      onAuthSuccess={onAuthSuccess}
      onLogout={onLogout}
    />
  );
}
