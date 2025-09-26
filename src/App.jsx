import { useCallback, useEffect, useRef, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Checkbox } from "@/components/ui/checkbox";
import { Copy } from "lucide-react";

function App() {
  const [length, setlength] = useState([10]);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null);
  const generatePassword = useCallback(() => {
    let password = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeSymbols) str += "!@#$%^&*()_+?><:{}[]";
    if (includeNumbers) str += "0123456789";
    for (let i = 1; i <= length[0]; i++) {
      let index = Math.floor(Math.random() * str.length + 1);
      password += str.charAt(index);
    }
    setPassword(password);
  }, [length, includeNumbers, includeSymbols]);
  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  return (
    <div className="main-container bg-surface-2 px-7 py-6 rounded-2xl text-text-primary gap-4 flex flex-col items-center w-full max-w-[400px]">
      <h1 className="text-xl font-semibold w-full">Password generator</h1>
      <div className="wrapper w-full relative ">
        <Input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="w-full"
          ref={passwordRef}
          readOnly
          disabled
        />
        <Copy
          className="cursor-pointer absolute  text-text-tertiary right-5 top-1/4 h-5 active:text-text-primary transition-colors duration-100 hover:text-text-secondary"
          onClick={() => {
            toast("Copied Password"),
              window.navigator.clipboard.writeText(password);
          }}
        />
      </div>
      <div className="wrapper flex w-full gap-2 items-center">
        <Slider
          value={length}
          onValueChange={(value) => setlength((length[0] = value))}
          min={1}
          max={20}
          step={1}
          className="w-full"
        />
        <p className="length w-fit shrink-0">Length : {length}</p>
      </div>
      <div className="wrapper flex w-full gap-2 items-center">
        <Checkbox
          id="include-symbols"
          className="cursor-pointer"
          onCheckedChange={() => {
            setIncludeSymbols(!includeSymbols);
          }}
        />
        <label htmlFor="include-symbols">Include symbols</label>
        <Checkbox
          id="include-numbers"
          className="cursor-pointer"
          onCheckedChange={() => {
            setIncludeNumbers(!includeNumbers);
          }}
        />
        <label htmlFor="include-numbers">Include numbers</label>
      </div>
      <Toaster position="bottom-center" />
    </div>
  );
}

export default App;
