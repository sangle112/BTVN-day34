import { Toaster, toast } from "sonner";
import Form from "./components/Form";
import congratulation from "./tools/congratulation";

export default function App() {
  const OTP = "123456";

  const confirmOTP = (value) => {
    if (value === OTP) {
      toast.success("OTP chính xác 🎉");
      congratulation();
    } else {
      toast.error("OTP không chính xác ❌");
    }
  };

  return (
    <main>
      <Form onSubmit={confirmOTP} OTPLength={OTP.length} />
      <Toaster position="top-right" />
    </main>
  );
}
