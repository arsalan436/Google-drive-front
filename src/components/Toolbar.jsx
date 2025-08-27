import { Button } from "@/components/ui/button";
import { useLocation } from "react-router-dom";

export default function Toolbar() {
  const { pathname } = useLocation();

  const isMyDrive = pathname === "/drive";
  const isOther = ["/shared", "/starred", "/recent", "/trash"].includes(pathname);

  return (
    <div className="flex items-center gap-2 p-2 border-b bg-gray-50">
      {isMyDrive && (
        <>
          <Button>New</Button>
          <Button>Upload</Button>
          <Button>Share</Button>
        </>
      )}
      {(isMyDrive || isOther) && (
        <>
          <Button>Sort</Button>
          <Button>Grid/List</Button>
        </>
      )}
    </div>
  );
}
