import { FileSpreadsheet, FileText, Presentation, Video } from "lucide-react";

export const FileTypeIcon = ({ fileType }: { fileType: string }) => {
  const type = fileType.toUpperCase();
  if (type === "PPTX" || type === "PPT") return <Presentation className="size-4" aria-hidden />;
  if (type === "XLSX" || type === "XLS") return <FileSpreadsheet className="size-4" aria-hidden />;
  if (type === "MP4") return <Video className="size-4" aria-hidden />;
  return <FileText className="size-4" aria-hidden />;
};
