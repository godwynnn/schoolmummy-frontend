import CustomHorizontalTab from "../../../components/CustomHorizontalTab";
import BankAccount from "./components/BankAccount";

export default function Payment() {
  const tools = [
    {
      label: "Bank Account",
      value: "bankaccount",
      content: <BankAccount />,
    },
  ];

  return (
    <div className="">
      <CustomHorizontalTab
        tools={tools}
        defaultTab={"bankaccount"}
        title={"Payment"}
      />
    </div>
  );
}
