import Counter from "@/shared/components/common/counter";
import { HomeForm } from "./components/form";

export default function Home() {
  return (
    <>
    <div className="flex flex-col gap-5">
      <h1>HomePage</h1>

      <HomeForm />

      <hr />
      
      <Counter />
    </div>
    </>
  );
}
