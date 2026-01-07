import React, { useState, useEffect } from 'react';
import { Upload, X, Trash2 } from 'lucide-react';
import { uploadVideo, listVideos, deleteVideo, type Video } from '../../lib/videoService';
import { Button } from '../ui/button';

export default function VideoUpload() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    const { data, error } = await listVideos();
    if (error) {
      setError(error);
    } else if (data) {
      setVideos(data);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      setError('Vänligen välj en videofil');
      return;
    }

    setUploading(true);
    setError(null);
    setSuccess(null);

    const { data, error: uploadError } = await uploadVideo(file);

    if (uploadError) {
      setError(uploadError);
    } else {
      setSuccess('Video uppladdad!');
      await loadVideos();
    }

    setUploading(false);
    e.target.value = '';
  };

  const handleDelete = async (fileName: string) => {
    if (!confirm('Är du säker på att du vill ta bort denna video?')) return;

    const { error: deleteError } = await deleteVideo(fileName);

    if (deleteError) {
      setError(deleteError);
    } else {
      setSuccess('Video borttagen!');
      await loadVideos();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Video Administration</h1>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center justify-between">
              <p className="text-red-800">{error}</p>
              <button onClick={() => setError(null)} className="text-red-600 hover:text-red-800">
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between">
              <p className="text-green-800">{success}</p>
              <button onClick={() => setSuccess(null)} className="text-green-600 hover:text-green-800">
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          <div className="mb-8">
            <label className="block mb-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-500 transition-colors cursor-pointer">
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleFileChange}
                  disabled={uploading}
                  className="hidden"
                />
                <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-lg font-medium text-gray-700 mb-2">
                  {uploading ? 'Laddar upp...' : 'Klicka för att ladda upp video'}
                </p>
                <p className="text-sm text-gray-500">MP4, MOV, WebM upp till 100MB</p>
              </div>
            </label>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Uppladdade videor ({videos.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video) => (
                <div key={video.id} className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
                  <div className="aspect-[9/16] bg-black">
                    <video
                      src={video.url}
                      controls
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-gray-600 mb-2 truncate">{video.name}</p>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(video.url, '_blank')}
                        className="flex-1"
                      >
                        Öppna
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(video.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
