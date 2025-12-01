import { Plus } from "lucide-react";
import Button from "../../../components/Button";

export default function TeacherTests() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-teal-700">CBT Dashboard</h1>
        <p className="text-gray-600">Manage and take tests with ease</p>
      </div>

      {/* Create Test Button */}
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-3xl font-bold text-gray-800">CBT</h1>
        <Button
          onClick={() => navigate("create-test")}
       text={'Create test'}
       Icon={Plus}/>
      </div>
    </div>
  );
}
