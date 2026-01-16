import { Loader2 } from "lucide-react";

const Loading = () => (
  <div className="flex h-screen w-full items-center justify-center bg-background">
    <Loader2 className="h-10 w-10 animate-spin text-primary" />
    <span className="sr-only">Yükleniyor...</span>
  </div>
);

export default Loading;
