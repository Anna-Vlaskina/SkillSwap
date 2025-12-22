export interface FileUploadItem {
  id: string;
  name: string;
  size: number;
}

export interface FileUploadProps {
  files?: FileUploadItem[];
  onFilesSelect?: (files: FileList | null) => void;
  onFileRemove?: (fileId: string) => void;
  accept?: string;
  multiple?: boolean;
  iconName?: string;
  isDragActive?: boolean;
  disabled?: boolean;
  isLoading?: boolean;
  label?: string;
  placeholder?: string;
  buttonText?: string;
  'aria-label'?: string;
  className?: string;
}