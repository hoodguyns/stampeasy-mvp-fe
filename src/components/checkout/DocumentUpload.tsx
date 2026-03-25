
import { useState } from 'react';
import { Upload, FileText, X } from 'lucide-react';

interface UploadedFile {
  name: string;
  size: number;
  path: string;
}

interface DocumentUploadProps {
  onFilesUploaded: (files: UploadedFile[]) => void;
}

export default function DocumentUpload({ onFilesUploaded }: DocumentUploadProps) {
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const uploadedFiles: UploadedFile[] = [];

    for (const file of Array.from(e.target.files)) {
      // Mock upload - in production, upload to S3
      const mockPath = `uploads/${Date.now()}_${file.name}`;
      uploadedFiles.push({
        name: file.name,
        size: file.size,
        path: mockPath
      });
    }

    const newFiles = [...files, ...uploadedFiles];
    setFiles(newFiles);
    onFilesUploaded(newFiles);
  };

  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    onFilesUploaded(newFiles);
  };

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition">
        <input
          type="file"
          multiple
          onChange={handleFileSelect}
          accept="image/*,application/pdf"
          className="hidden"
          id="document-upload"
        />
        <label htmlFor="document-upload" className="cursor-pointer">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-700 font-medium mb-1">
            Click to upload documents
          </p>
          <p className="text-sm text-gray-500">
            PDF or Images (Max 5MB each)
          </p>
        </label>
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-semibold text-gray-900">Uploaded Documents ({files.length})</h4>
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-primary-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{file.name}</p>
                  <p className="text-xs text-gray-500">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>
              <button
                onClick={() => removeFile(index)}
                className="text-red-600 hover:text-red-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}