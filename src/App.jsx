import React, { useState } from "react";
import WelcomeScreen from "./components/WelcomeScreen";
import TransactionListScreen from "./components/TransactionListScreen";
import TransactionDetailScreen from "./components/TransactionDetailScreen.jsx";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("welcome");
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  // Example render logic, adjust as needed for your app
  if (currentScreen === "welcome") {
    return <WelcomeScreen onContinue={() => setCurrentScreen("list")} />;
  }
  if (currentScreen === "list") {
    return (
      <TransactionListScreen
        onSelectTransaction={transaction => {
          setSelectedTransaction(transaction);
          setCurrentScreen("detail");
        }}
      />
    );
  }
  if (currentScreen === "detail" && selectedTransaction) {
    return (
      <TransactionDetailScreen
        transaction={selectedTransaction}
        onBack={() => setCurrentScreen("list")}
      />
    );
  }
  return null;
}