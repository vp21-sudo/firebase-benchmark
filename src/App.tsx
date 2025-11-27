// import { Button } from "@/components/ui/button";
// import { GenerateRecords } from "@/firebase/firestore/orders";
import OrdersBenchmark from "./components/custom/benchmark-table";

const App = () => {
  // const RECORDS_TO_CREATE = 1_000;
  return (
    <div className=" w-full h-screen flex justify-center items-center px-10">
      {/*<Button onClick={() => GenerateRecords(RECORDS_TO_CREATE)}>
        Add records
      </Button>*/}
      <OrdersBenchmark />
    </div>
  );
};
export default App;
